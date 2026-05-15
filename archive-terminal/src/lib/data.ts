import { Database, Document, SearchFilters } from '@/types';
import dbData from '@/data/documents.json';

const db = dbData as unknown as Database;

let indexBuilt = false;

interface SearchIndex {
  keywordIndex: Map<string, Set<number>>;
  categoryIndex: Map<string, Set<number>>;
  secrecyIndex: Map<string, Set<number>>;
  visibilityIndex: Map<string, Set<number>>;
  natureIndex: Map<string, Set<number>>;
  eventIndex: Map<string, Set<number>>;
  entityIndex: Map<string, Set<number>>;
  organizationIndex: Map<string, Set<number>>;
  locationIndex: Map<string, Set<number>>;
  technologyIndex: Map<string, Set<number>>;
  vesselIndex: Map<string, Set<number>>;
  allEvents: string[];
  allEntities: string[];
  allOrganizations: string[];
  allLocations: string[];
  allTechnologies: string[];
  allVessels: string[];
  allCategories: string[];
  allSecrecyLevels: string[];
  allVisibilities: string[];
  allNatures: string[];
}

let index: SearchIndex;

function buildIndex(): void {
  if (indexBuilt) return;

  const keywordIndex = new Map<string, Set<number>>();
  const categoryIndex = new Map<string, Set<number>>();
  const secrecyIndex = new Map<string, Set<number>>();
  const visibilityIndex = new Map<string, Set<number>>();
  const natureIndex = new Map<string, Set<number>>();
  const eventIndex = new Map<string, Set<number>>();
  const entityIndex = new Map<string, Set<number>>();
  const organizationIndex = new Map<string, Set<number>>();
  const locationIndex = new Map<string, Set<number>>();
  const technologyIndex = new Map<string, Set<number>>();
  const vesselIndex = new Map<string, Set<number>>();

  const allEvents = new Set<string>();
  const allEntities = new Set<string>();
  const allOrganizations = new Set<string>();
  const allLocations = new Set<string>();
  const allTechnologies = new Set<string>();
  const allVessels = new Set<string>();
  const allCategories = new Set<string>();
  const allSecrecyLevels = new Set<string>();
  const allVisibilities = new Set<string>();
  const allNatures = new Set<string>();

  for (const doc of db.documents) {
    const id = doc.id;

    // Keywords from title and content
    const keywords = `${doc.title} ${doc.content}`.split(/[\s，。、；：！？\n\r…—\-\.\,\!\?\"\'、\s]+/);
    for (const kw of keywords) {
      if (kw.length < 2) continue;
      if (!keywordIndex.has(kw)) keywordIndex.set(kw, new Set());
      keywordIndex.get(kw)!.add(id);
    }

    // Category
    if (doc.category) {
      if (!categoryIndex.has(doc.category)) categoryIndex.set(doc.category, new Set());
      categoryIndex.get(doc.category)!.add(id);
      allCategories.add(doc.category);
    }

    // Secrecy
    if (doc.secrecy_level) {
      if (!secrecyIndex.has(doc.secrecy_level)) secrecyIndex.set(doc.secrecy_level, new Set());
      secrecyIndex.get(doc.secrecy_level)!.add(id);
      allSecrecyLevels.add(doc.secrecy_level);
    }

    // Visibility
    if (doc.visibility) {
      if (!visibilityIndex.has(doc.visibility)) visibilityIndex.set(doc.visibility, new Set());
      visibilityIndex.get(doc.visibility)!.add(id);
      allVisibilities.add(doc.visibility);
    }

    // Nature
    if (doc.nature) {
      if (!natureIndex.has(doc.nature)) natureIndex.set(doc.nature, new Set());
      natureIndex.get(doc.nature)!.add(id);
      allNatures.add(doc.nature);
    }

    // Events
    for (const event of doc.events) {
      if (!eventIndex.has(event)) eventIndex.set(event, new Set());
      eventIndex.get(event)!.add(id);
      allEvents.add(event);
    }

    // Entities
    for (const person of doc.entities.persons) {
      if (!entityIndex.has(person)) entityIndex.set(person, new Set());
      entityIndex.get(person)!.add(id);
      allEntities.add(person);
    }
    for (const org of doc.entities.organizations) {
      if (!organizationIndex.has(org)) organizationIndex.set(org, new Set());
      organizationIndex.get(org)!.add(id);
      allOrganizations.add(org);
    }
    for (const loc of doc.entities.locations) {
      if (!locationIndex.has(loc)) locationIndex.set(loc, new Set());
      locationIndex.get(loc)!.add(id);
      allLocations.add(loc);
    }
    for (const tech of doc.entities.technologies) {
      if (!technologyIndex.has(tech)) technologyIndex.set(tech, new Set());
      technologyIndex.get(tech)!.add(id);
      allTechnologies.add(tech);
    }
    for (const vessel of doc.entities.vessels) {
      if (!vesselIndex.has(vessel)) vesselIndex.set(vessel, new Set());
      vesselIndex.get(vessel)!.add(id);
      allVessels.add(vessel);
    }
  }

  index = {
    keywordIndex,
    categoryIndex,
    secrecyIndex,
    visibilityIndex,
    natureIndex,
    eventIndex,
    entityIndex,
    organizationIndex,
    locationIndex,
    technologyIndex,
    vesselIndex,
    allEvents: Array.from(allEvents).sort(),
    allEntities: Array.from(allEntities).sort(),
    allOrganizations: Array.from(allOrganizations).sort(),
    allLocations: Array.from(allLocations).sort(),
    allTechnologies: Array.from(allTechnologies).sort(),
    allVessels: Array.from(allVessels).sort(),
    allCategories: Array.from(allCategories),
    allSecrecyLevels: Array.from(allSecrecyLevels).sort((a, b) => {
      const o: Record<string, number> = { 'I': 1, 'II': 2, 'III': 3, 'IV': 4, 'V': 5, 'VI': 6 };
      return (o[a] || 0) - (o[b] || 0);
    }),
    allVisibilities: Array.from(allVisibilities),
    allNatures: Array.from(allNatures),
  };

  indexBuilt = true;
}

export function getDatabase(): Database {
  buildIndex();
  return db;
}

export function getAllDocuments(): Document[] {
  return db.documents;
}

export function getDocumentById(id: number): Document | undefined {
  return db.documents.find(d => d.id === id);
}

export function getDocumentsByCategory(category: string): Document[] {
  return db.documents.filter(d => d.category === category);
}

export function getDocumentsByEvent(event: string): Document[] {
  return db.documents.filter(d => d.events.includes(event));
}

export function getRelatedDocuments(doc: Document, limit = 10): Document[] {
  buildIndex();
  const scored = new Map<number, number>();

  for (const event of doc.events) {
    const docs = index.eventIndex.get(event);
    if (docs) for (const id of docs) {
      if (id === doc.id) continue;
      scored.set(id, (scored.get(id) || 0) + 5);
    }
  }
  for (const org of doc.entities.organizations) {
    const docs = index.organizationIndex.get(org);
    if (docs) for (const id of docs) {
      if (id === doc.id) continue;
      scored.set(id, (scored.get(id) || 0) + 3);
    }
  }
  for (const tech of doc.entities.technologies) {
    const docs = index.technologyIndex.get(tech);
    if (docs) for (const id of docs) {
      if (id === doc.id) continue;
      scored.set(id, (scored.get(id) || 0) + 3);
    }
  }
  for (const loc of doc.entities.locations) {
    const docs = index.locationIndex.get(loc);
    if (docs) for (const id of docs) {
      if (id === doc.id) continue;
      scored.set(id, (scored.get(id) || 0) + 2);
    }
  }

  const sorted = Array.from(scored.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([id]) => db.documents.find(d => d.id === id))
    .filter(Boolean) as Document[];

  return sorted;
}

export function searchDocuments(filters: SearchFilters): Document[] {
  buildIndex();
  const { query, categories, secrecy_levels, visibilities, natures, events, entities, organizations, locations, technologies, vessels } = filters;

  let resultIds: Set<number> | null = null;

  // Full text search
  if (query && query.trim().length > 0) {
    const terms = query.trim().split(/[\s，。；：、！？\n\r…—\-\.\,\!\?\"\'、\s]+/).filter(t => t.length >= 1);
    const matches = new Set<number>();
    for (const term of terms) {
      // Partial match against keyword index
      for (const [key, ids] of index.keywordIndex) {
        if (key.includes(term) || term.includes(key)) {
          for (const id of ids) matches.add(id);
        }
      }
      // Also search in title/content directly
      for (const doc of db.documents) {
        if (doc.title.includes(term) || doc.content.includes(term)) {
          matches.add(doc.id);
        }
      }
    }
    resultIds = matches;
  }

  function intersect(ids: Set<number> | null, filter: Set<number>): Set<number> {
    if (!ids) return filter;
    const result = new Set<number>();
    for (const id of ids) {
      if (filter.has(id)) result.add(id);
    }
    return result;
  }

  if (categories.length > 0) {
    const cats = new Set<number>();
    for (const c of categories) {
      const ids = index.categoryIndex.get(c);
      if (ids) for (const id of ids) cats.add(id);
    }
    resultIds = intersect(resultIds, cats);
  }

  if (secrecy_levels.length > 0) {
    const secs = new Set<number>();
    for (const s of secrecy_levels) {
      const ids = index.secrecyIndex.get(s);
      if (ids) for (const id of ids) secs.add(id);
    }
    resultIds = intersect(resultIds, secs);
  }

  if (visibilities.length > 0) {
    const vis = new Set<number>();
    for (const v of visibilities) {
      const ids = index.visibilityIndex.get(v);
      if (ids) for (const id of ids) vis.add(id);
    }
    resultIds = intersect(resultIds, vis);
  }

  if (natures.length > 0) {
    const nats = new Set<number>();
    for (const n of natures) {
      const ids = index.natureIndex.get(n);
      if (ids) for (const id of ids) nats.add(id);
    }
    resultIds = intersect(resultIds, nats);
  }

  if (events.length > 0) {
    const evts = new Set<number>();
    for (const e of events) {
      const ids = index.eventIndex.get(e);
      if (ids) for (const id of ids) evts.add(id);
    }
    resultIds = intersect(resultIds, evts);
  }

  if (entities.length > 0) {
    const ents = new Set<number>();
    for (const e of entities) {
      const ids = index.entityIndex.get(e);
      if (ids) for (const id of ids) ents.add(id);
    }
    resultIds = intersect(resultIds, ents);
  }

  if (organizations.length > 0) {
    const orgs = new Set<number>();
    for (const o of organizations) {
      const ids = index.organizationIndex.get(o);
      if (ids) for (const id of ids) orgs.add(id);
    }
    resultIds = intersect(resultIds, orgs);
  }

  if (locations.length > 0) {
    const locs = new Set<number>();
    for (const l of locations) {
      const ids = index.locationIndex.get(l);
      if (ids) for (const id of ids) locs.add(id);
    }
    resultIds = intersect(resultIds, locs);
  }

  if (technologies.length > 0) {
    const techs = new Set<number>();
    for (const t of technologies) {
      const ids = index.technologyIndex.get(t);
      if (ids) for (const id of ids) techs.add(id);
    }
    resultIds = intersect(resultIds, techs);
  }

  if (vessels.length > 0) {
    const vess = new Set<number>();
    for (const v of vessels) {
      const ids = index.vesselIndex.get(v);
      if (ids) for (const id of ids) vess.add(id);
    }
    resultIds = intersect(resultIds, vess);
  }

  if (!resultIds) return db.documents;

  return db.documents.filter(d => resultIds!.has(d.id));
}

export function getAllEvents(): string[] {
  buildIndex();
  return index.allEvents;
}

export function getAllEntities(): string[] {
  buildIndex();
  return index.allEntities;
}

export function getAllOrganizations(): string[] {
  buildIndex();
  return index.allOrganizations;
}

export function getAllLocations(): string[] {
  buildIndex();
  return index.allLocations;
}

export function getAllTechnologies(): string[] {
  buildIndex();
  return index.allTechnologies;
}

export function getAllVessels(): string[] {
  buildIndex();
  return index.allVessels;
}

export function getAllCategories(): string[] {
  buildIndex();
  return index.allCategories;
}

export function getCategoryInfo(): { name: string; count: number }[] {
  return Object.entries(db.metadata.categories).map(([name, count]) => ({ name, count }));
}

export function getSecrecyLevels(): string[] {
  buildIndex();
  return index.allSecrecyLevels;
}

export function getVisibilities(): string[] {
  buildIndex();
  return index.allVisibilities;
}

export function getNatures(): string[] {
  buildIndex();
  return index.allNatures;
}
