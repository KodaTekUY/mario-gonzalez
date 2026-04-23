export const siteConfig = {
  nombre: 'Mario González',
  años: 15,
  trabajos: 200,
  /** Solo dígitos sin el prefijo 598 */
  telefono: '093334997',
  telefonoVisual: '093 334 997',
  email: 'mariogonchi@gmail.com',
  testimonios: [
    {
      texto:
        'Excelente trabajo, muy prolijo y cumplió con los tiempos. Pintó toda la casa y quedó impecable. Lo recomiendo sin dudarlo.',
      cliente: 'Carlos M.',
      inicial: 'C',
      zona: 'Montevideo · Pocitos',
    },
    {
      texto:
        'Rápido, honesto y muy cuidadoso con los muebles. Me pasó el presupuesto al día siguiente de la visita y fue lo que necesitaba.',
      cliente: 'Laura S.',
      inicial: 'L',
      zona: 'Ciudad de la Costa',
    },
    {
      texto:
        'Buen precio, buena atención y excelente resultado.',
      cliente: 'Roberto F.',
      inicial: 'R',
      zona: 'Solymar',
    },
    {
      texto:
        'Muy profesional, cumplió con los tiempos y el resultado fue excepcional.',
      cliente: 'Patricia V.',
      inicial: 'P',
      zona: 'Montevideo · Parque Batlle',
    },
  ],
} as const

export type SiteConfig = typeof siteConfig
