// The 14 DVSA car theory test categories, in the order the DVSA revision material uses.
// `video` = matching video in the "Theory Test" YouTube playlist (DRIVING THEORY UK).
export const topics = [
  { id: 'alertness', n: 1, en: 'Alertness', tr: 'Dikkat ve uyanıklık', video: 'KF_ZQbnTx10' },
  { id: 'attitude', n: 2, en: 'Attitude', tr: 'Sürücü tutumu', video: '-iu2P3nuWEI' },
  { id: 'safety-vehicle', n: 3, en: 'Safety and your vehicle', tr: 'Güvenlik ve aracınız', video: 'EcFsJXCG_i0' },
  { id: 'safety-margins', n: 4, en: 'Safety margins', tr: 'Güvenlik mesafeleri', video: 'ZiiZ1Fi6Yyw' },
  { id: 'hazard-awareness', n: 5, en: 'Hazard awareness', tr: 'Tehlike farkındalığı', video: 'ahUZcYEuXvY' },
  { id: 'vulnerable', n: 6, en: 'Vulnerable road users', tr: 'Korunmasız yol kullanıcıları', video: 'wYC5KiWBOnE', video2: 'n5FPEytt2as' },
  { id: 'other-vehicles', n: 7, en: 'Other types of vehicle', tr: 'Diğer araç türleri', video: 'pwGpytE0qZE' },
  { id: 'vehicle-handling', n: 8, en: 'Vehicle handling', tr: 'Araç kullanımı ve hâkimiyet', video: 'y0nRvssHBeE' },
  { id: 'motorway', n: 9, en: 'Motorway rules', tr: 'Otoyol kuralları', video: 'rD47l1BAthQ' },
  { id: 'rules-road', n: 10, en: 'Rules of the road', tr: 'Yol kuralları', video: 'aOldl_tJ37M' },
  { id: 'signs', n: 11, en: 'Road and traffic signs', tr: 'Yol ve trafik işaretleri', video: 'ggjOKwy8xiE' },
  { id: 'documents', n: 12, en: 'Essential documents', tr: 'Gerekli belgeler', video: '1V62w5oP1Mw' },
  { id: 'incidents', n: 13, en: 'Incidents, accidents and emergencies', tr: 'Olaylar, kazalar ve acil durumlar', video: 'RdgaXXX5eEM' },
  { id: 'loading', n: 14, en: 'Vehicle loading', tr: 'Araç yükleme', video: 'FUftcpJL_6w' }
]

export const topicById = Object.fromEntries(topics.map((t) => [t.id, t]))

export const youtube = (id) => `https://www.youtube.com/watch?v=${id}&list=PLOdGCWUxoMC8ZBZmYheccbJc5YG5hZc08`
