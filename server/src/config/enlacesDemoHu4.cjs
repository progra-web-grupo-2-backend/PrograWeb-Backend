'use strict';
// HU-4 · Documentos de ejemplo (Google Docs públicos, solo lectura) de las versiones de demo.
// Los usan el seeder de la HU-4 y la migración que reemplaza los enlaces inventados en bases ya cargadas.

const doc = (id) => `https://docs.google.com/document/d/${id}/edit?usp=sharing`;

const DOCS = {
  planV1: doc('1dfb24fL2N3yER_xvSmjG93iaQK1NBs_VGUsVD3_d6yg'),
  planV2: doc('1Ls3LRn3PM7WOxAEwq8XQfIvIHPXu7qN0A7jKzHHjdaA'),
  planV3: doc('12oO01VH1RmecR7RMh7GGEzrxLb_NhouuMfINPxDl9MI'),
  marcoV1: doc('1yab-GU-T49lp1tzDA52JW9JG2B7tIZ_KEei1v7JQpcw'),
  disenoV1: doc('15KU5OMQ2yHVcAKV8SSJcxeLUSK9nCnVQVsSnlA1I6fU'),
  disenoV2: doc('1DXwA1JvCC0dDdj1kjDUwN5IY6Sf1av8yC1s9ehYgM9o'),
};

// Enlace de cada avance de demo, por su id.
// t-047: av-001…av-006 · t-012 (concluido): av-007…av-011 reutilizan los documentos del mismo tipo.
const ENLACES_DEMO = {
  'av-001': DOCS.planV1,
  'av-002': DOCS.planV2,
  'av-003': DOCS.planV3,
  'av-004': DOCS.marcoV1,
  'av-005': DOCS.disenoV1,
  'av-006': DOCS.disenoV2,
  'av-007': DOCS.planV3,
  'av-008': DOCS.marcoV1,
  'av-009': DOCS.disenoV2,
  'av-010': DOCS.disenoV2,
  'av-011': DOCS.disenoV2,
};

module.exports = { ENLACES_DEMO };
