'use strict';
const { ENLACES_DEMO } = require('../../config/enlacesDemoHu4.cjs');

/**
 * HU-4 · Reemplaza los enlaces inventados de las versiones de demo (https://drive.google.com/file/d/e-001-v1, …)
 * por Google Docs reales y públicos. Solo cambia esos 11 avances y solo si todavía tienen el enlace inventado:
 * no toca ningún avance registrado por los usuarios. En una base nueva no cambia nada (el seeder ya los trae).
 */
const ENLACE_INVENTADO = 'https://drive.google.com/file/d/%';

module.exports = {
  async up(queryInterface) {
    for (const [id, enlace] of Object.entries(ENLACES_DEMO)) {
      await queryInterface.sequelize.query('UPDATE avances SET enlace = :enlace WHERE id = :id AND enlace LIKE :inventado', {
        replacements: { id, enlace, inventado: ENLACE_INVENTADO },
      });
    }
  },

  async down(queryInterface) {
    // Vuelve al enlace inventado original solo en los avances que esta migración cambió.
    for (const [id, enlace] of Object.entries(ENLACES_DEMO)) {
      await queryInterface.sequelize.query(
        `UPDATE avances SET enlace = 'https://drive.google.com/file/d/' || "entregableId" || '-v' || version
         WHERE id = :id AND enlace = :enlace`,
        { replacements: { id, enlace } }
      );
    }
  },
};
