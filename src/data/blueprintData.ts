import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Tes Sumatif
 * Kurikulum Merdeka - Fase C (Kelas VI) Mata Pelajaran IPAS
 * Materi Pokok: Pahlawan Nasional dan Nilai-Nilai Kepahlawanan
 *
 * Distribusi:
 * - Bagian A (No. 1 - 40): Pilihan Ganda (PG), Bobot 1 Poin
 * Total Skor Maksimal: 40 Poin
 */

export interface BlueprintDefinition {
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: CognitiveLevel;
  bobotSkor: number;
}

export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  1: {
    elemen: 'Pemahaman IPAS',
    tujuanPembelajaran:
      'Peserta didik memahami makna dan kriteria pemberian gelar Pahlawan Nasional di Indonesia.',
    indikatorSoal:
      'Peserta didik dapat menjelaskan pihak yang berhak menerima gelar Pahlawan Nasional.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Pemahaman IPAS',
    tujuanPembelajaran:
      'Peserta didik mengenal sejarah perjuangan bangsa dan hari-hari besar nasional.',
    indikatorSoal:
      'Peserta didik dapat menyebutkan tanggal peringatan Hari Pahlawan di Indonesia.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Pemahaman IPAS',
    tujuanPembelajaran:
      'Peserta didik mengenal peristiwa sejarah penting yang melatarbelakangi peringatan Hari Pahlawan.',
    indikatorSoal:
      'Peserta didik dapat mengidentifikasi peristiwa sejarah yang diperingati pada Hari Pahlawan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Pemahaman IPAS',
    tujuanPembelajaran:
      'Peserta didik mengenal tokoh-tokoh pahlawan nasional dan perannya dalam perjuangan kemerdekaan.',
    indikatorSoal:
      'Peserta didik dapat menyebutkan tokoh yang membakar semangat arek-arek Surabaya melalui pidato radio pada 10 November 1945.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Pemahaman IPAS',
    tujuanPembelajaran:
      'Peserta didik mengenal tokoh-tokoh pahlawan nasional dan perannya dalam perjuangan kemerdekaan.',
    indikatorSoal:
      'Peserta didik dapat mengidentifikasi dua tokoh proklamator kemerdekaan Indonesia.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Pemahaman IPAS',
    tujuanPembelajaran:
      'Peserta didik mengenal tokoh pahlawan nasional di bidang pendidikan dan kebudayaan.',
    indikatorSoal:
      'Peserta didik dapat mengidentifikasi pendiri Taman Siswa yang dijuluki Bapak Pendidikan Nasional.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Pemahaman IPAS',
    tujuanPembelajaran:
      'Peserta didik mengenal tokoh pahlawan nasional di bidang pendidikan dan kebudayaan.',
    indikatorSoal:
      'Peserta didik dapat menyebutkan tokoh pencipta lagu kebangsaan Indonesia Raya.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Pemahaman IPAS',
    tujuanPembelajaran:
      'Peserta didik mengenal tokoh pahlawan perempuan Indonesia beserta bidang perjuangannya.',
    indikatorSoal:
      'Peserta didik dapat menjelaskan bidang perjuangan R.A. Kartini bagi kaum perempuan Indonesia.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Pemahaman IPAS',
    tujuanPembelajaran:
      'Peserta didik mengenal tokoh-tokoh pahlawan nasional dari berbagai kerajaan dan daerah di Nusantara.',
    indikatorSoal:
      'Peserta didik dapat menyebutkan julukan Sultan Hasanuddin dari Kerajaan Gowa.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Pemahaman IPAS',
    tujuanPembelajaran:
      'Peserta didik mengenal strategi perjuangan tokoh militer dalam mempertahankan kemerdekaan.',
    indikatorSoal:
      'Peserta didik dapat menyebutkan strategi perlawanan yang dipimpin oleh Jenderal Sudirman.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  11: {
    elemen: 'Pemahaman IPAS',
    tujuanPembelajaran:
      'Peserta didik mengenal tokoh pahlawan nasional dari berbagai daerah di Indonesia.',
    indikatorSoal:
      'Peserta didik dapat mengidentifikasi daerah asal perlawanan Kapitan Pattimura terhadap Belanda.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  12: {
    elemen: 'Pemahaman IPAS',
    tujuanPembelajaran:
      'Peserta didik mengenal tokoh pahlawan perempuan dari berbagai daerah di Indonesia.',
    indikatorSoal:
      'Peserta didik dapat menyebutkan daerah asal pahlawan nasional Cut Nyak Dien.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Pemahaman IPAS',
    tujuanPembelajaran:
      'Peserta didik mengenal tokoh pahlawan nasional dari daerah Bali dan perjuangannya.',
    indikatorSoal:
      'Peserta didik dapat mengidentifikasi pahlawan nasional asal Bali yang memimpin pasukan Ciung Wanara.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Pemahaman IPAS',
    tujuanPembelajaran:
      'Peserta didik memahami nilai-nilai kepahlawanan yang mendasari perjuangan bangsa Indonesia.',
    indikatorSoal:
      'Peserta didik dapat menentukan istilah untuk sikap mendahulukan kepentingan bangsa dan negara di atas kepentingan pribadi.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Pemahaman IPAS',
    tujuanPembelajaran:
      'Peserta didik mengidentifikasi nilai-nilai kepahlawanan berdasarkan kisah perjuangan rakyat.',
    indikatorSoal:
      'Disajikan ilustrasi pejuang bersenjatakan bambu runcing melawan penjajah bersenjata modern, peserta didik dapat menentukan nilai kepahlawanan yang ditunjukkan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Pemahaman IPAS',
    tujuanPembelajaran:
      'Peserta didik memahami nilai-nilai kepahlawanan yang mendasari perjuangan bangsa Indonesia.',
    indikatorSoal:
      'Peserta didik dapat mengidentifikasi nilai ketulusan pahlawan yang berjuang tanpa mengharapkan imbalan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Pemahaman IPAS',
    tujuanPembelajaran:
      'Peserta didik memahami bentuk penghormatan terhadap jasa para pahlawan di lingkungan sekolah.',
    indikatorSoal:
      'Peserta didik dapat menjelaskan tujuan kegiatan mengheningkan cipta dalam upacara bendera.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Keterampilan Proses',
    tujuanPembelajaran:
      'Peserta didik menerapkan cara menghargai jasa para pahlawan dalam kehidupan sebagai pelajar.',
    indikatorSoal:
      'Peserta didik dapat menentukan cara paling tepat bagi pelajar untuk menghargai jasa pahlawan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Pemahaman IPAS',
    tujuanPembelajaran:
      'Peserta didik mengenal situs dan tempat penghormatan kepada para pahlawan nasional.',
    indikatorSoal:
      'Peserta didik dapat menyebutkan nama tempat dimakamkannya para pahlawan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Pemahaman IPAS',
    tujuanPembelajaran:
      'Peserta didik memahami makna kemerdekaan sebagai warisan terbesar perjuangan para pahlawan.',
    indikatorSoal:
      'Peserta didik dapat mengidentifikasi warisan terbesar dari perjuangan para pahlawan yang dinikmati hingga kini.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  21: {
    elemen: 'Keterampilan Proses',
    tujuanPembelajaran:
      'Peserta didik mengevaluasi perilaku yang mencerminkan dan tidak mencerminkan penghargaan terhadap jasa pahlawan.',
    indikatorSoal:
      'Disajikan empat pilihan perilaku, peserta didik dapat memilih sikap yang tidak menghargai jasa pahlawan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  22: {
    elemen: 'Pemahaman IPAS',
    tujuanPembelajaran:
      'Peserta didik memahami makna dan warisan peristiwa Sumpah Pemuda 28 Oktober 1928.',
    indikatorSoal:
      'Peserta didik dapat menyebutkan salah satu isi Sumpah Pemuda 1928 yang diwarisi hingga kini.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  23: {
    elemen: 'Pemahaman IPAS',
    tujuanPembelajaran:
      'Peserta didik mengidentifikasi nilai persatuan dan kesatuan dalam perjuangan melawan penjajah.',
    indikatorSoal:
      'Disajikan gambaran persatuan pejuang dari berbagai suku, agama, dan daerah, peserta didik dapat menentukan nilai kepahlawanan yang tercermin.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  24: {
    elemen: 'Pemahaman IPAS',
    tujuanPembelajaran:
      'Peserta didik memahami persyaratan penganugerahan gelar Pahlawan Nasional.',
    indikatorSoal:
      'Peserta didik dapat menentukan salah satu syarat seseorang dapat dianugerahi gelar Pahlawan Nasional.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  25: {
    elemen: 'Pemahaman IPAS',
    tujuanPembelajaran:
      'Peserta didik mengenal tokoh-tokoh perlawanan daerah terhadap penjajah Belanda di Indonesia.',
    indikatorSoal:
      'Peserta didik dapat mengidentifikasi peristiwa perang yang dipimpin oleh Tuanku Imam Bonjol.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  26: {
    elemen: 'Pemahaman IPAS',
    tujuanPembelajaran:
      'Peserta didik mengenal peristiwa perjuangan mempertahankan kemerdekaan di daerah Bali.',
    indikatorSoal:
      'Peserta didik dapat menyebutkan nama pertempuran habis-habisan yang dipimpin I Gusti Ngurah Rai.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  27: {
    elemen: 'Keterampilan Proses',
    tujuanPembelajaran:
      'Peserta didik meneladani sikap dan karakter pahlawan nasional dari kisah perjuangannya.',
    indikatorSoal:
      'Disajikan kisah Jenderal Sudirman memimpin perang gerilya saat sakit dan ditandu, peserta didik dapat menentukan nilai utama yang patut diteladani.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  28: {
    elemen: 'Keterampilan Proses',
    tujuanPembelajaran:
      'Peserta didik menerapkan nilai cinta tanah air dalam aktivitas kehidupan sehari-hari.',
    indikatorSoal:
      'Peserta didik dapat memilih contoh penerapan sikap cinta tanah air dalam kehidupan sehari-hari.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  29: {
    elemen: 'Pemahaman IPAS',
    tujuanPembelajaran:
      'Peserta didik memahami Pancasila sebagai warisan luhur para pendiri bangsa.',
    indikatorSoal:
      'Peserta didik dapat menjelaskan fungsi Pancasila yang dirumuskan para pendiri bangsa.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  30: {
    elemen: 'Keterampilan Proses',
    tujuanPembelajaran:
      'Peserta didik menunjukkan bentuk penghargaan terhadap jasa pahlawan di lingkungan masyarakat.',
    indikatorSoal:
      'Peserta didik dapat menentukan tindakan menghargai jasa pahlawan yang tepat di lingkungan masyarakat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  31: {
    elemen: 'Keterampilan Proses',
    tujuanPembelajaran:
      'Peserta didik menerapkan nilai persatuan dan toleransi dalam keberagaman di lingkungan sekolah.',
    indikatorSoal:
      'Disajikan studi kasus teman sekelas yang berbeda suku, peserta didik dapat menentukan sikap tepat sebagai wujud meneruskan perjuangan pahlawan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  32: {
    elemen: 'Keterampilan Proses',
    tujuanPembelajaran:
      'Peserta didik menganalisis peran dan makna kepahlawanan dalam konteks kehidupan masa kini.',
    indikatorSoal:
      'Disajikan ilustrasi tenaga kesehatan saat wabah penyakit, peserta didik dapat menganalisis alasan mereka disebut pahlawan masa kini.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  33: {
    elemen: 'Pemahaman IPAS',
    tujuanPembelajaran:
      'Peserta didik memahami latar belakang terjadinya Pertempuran 10 November 1945 di Surabaya.',
    indikatorSoal:
      'Peserta didik dapat menjelaskan penyebab utama pecahnya Pertempuran 10 November 1945 di Surabaya.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  34: {
    elemen: 'Keterampilan Proses',
    tujuanPembelajaran:
      'Peserta didik mengambil keputusan etis dan bijak dalam menghormati pahlawan di era digital.',
    indikatorSoal:
      'Disajikan kasus video ejekan terhadap pahlawan daerah lain di media sosial, peserta didik dapat menentukan sikap pelajar yang paling tepat.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  35: {
    elemen: 'Keterampilan Proses',
    tujuanPembelajaran:
      'Peserta didik menganalisis tujuan kebijakan pemerintah dalam penilaian penganugerahan gelar Pahlawan Nasional.',
    indikatorSoal:
      'Peserta didik dapat menyimpulkan tujuan utama proses penilaian ketat dalam pemberian gelar Pahlawan Nasional.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  36: {
    elemen: 'Keterampilan Proses',
    tujuanPembelajaran:
      'Peserta didik merefleksikan makna kemerdekaan dan tanggung jawab generasi muda dalam mengisinya.',
    indikatorSoal:
      'Disajikan analogi kemerdekaan ibarat rumah yang dibangun dengan susah payah, peserta didik dapat menafsirkan maknanya bagi generasi muda.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  37: {
    elemen: 'Keterampilan Proses',
    tujuanPembelajaran:
      'Peserta didik membandingkan nilai-nilai perjuangan dari beberapa tokoh pahlawan nasional.',
    indikatorSoal:
      'Disajikan perbandingan perjuangan Cut Nyak Dien dan Dewi Sartika, peserta didik dapat menyimpulkan persamaan nilai keduanya.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  38: {
    elemen: 'Keterampilan Proses',
    tujuanPembelajaran:
      'Peserta didik merancang kegiatan peringatan Hari Pahlawan yang bermakna sesuai kondisi yang ada.',
    indikatorSoal:
      'Disajikan situasi keterbatasan dana kelas untuk peringatan Hari Pahlawan, peserta didik dapat memilih kegiatan yang paling bermakna.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  39: {
    elemen: 'Keterampilan Proses',
    tujuanPembelajaran:
      'Peserta didik menarik kesimpulan tentang sifat nasional perjuangan kemerdekaan dari keberagaman asal pahlawan.',
    indikatorSoal:
      'Disajikan fakta asal pahlawan nasional dari berbagai daerah di Indonesia, peserta didik dapat menarik kesimpulan yang tepat.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  40: {
    elemen: 'Pemahaman IPAS',
    tujuanPembelajaran:
      'Peserta didik mengenal tokoh pahlawan nasional dari Bali dalam melawan penjajah Belanda.',
    indikatorSoal:
      'Peserta didik dapat menyebutkan tokoh pahlawan dari Bali yang memimpin Perang Jagaraga melawan penjajah Belanda.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
};

/**
 * Format label bentuk soal
 */
export function getBentukSoalLabel(type: string): string {
  switch (type) {
    case 'pg':
      return 'Pilihan Ganda (PG)';
    case 'pgk':
      return 'Pilihan Ganda Kompleks (PGK)';
    case 'pgk_kategori':
      return 'Benar / Salah (PGK Kategori)';
    default:
      return 'Pilihan Ganda';
  }
}

/**
 * Format label level kognitif
 */
export function getCognitiveLevelLabel(level: CognitiveLevel): string {
  switch (level) {
    case 'L1':
      return 'L1 (Pemahaman / Mengingat)';
    case 'L2':
      return 'L2 (Aplikasi / Penerapan)';
    case 'L3':
      return 'L3 (Penalaran / Analisis HOTS)';
    default:
      return 'L2 (Aplikasi)';
  }
}

/**
 * Mendapatkan format string ringkas kunci jawaban
 */
export function formatCorrectAnswer(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A';
  }
  if (q.type === 'pgk') {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.join(', ');
    }
    return String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori') {
    if (q.statements && q.statements.length > 0) {
      return q.statements
        .map((st, i) => `${i + 1}:${st.correctAnswer ? 'B' : 'S'}`)
        .join(', ');
    }
    return 'B/S';
  }
  return '-';
}

/**
 * Menghasilkan metadata blueprint lengkap untuk butir soal tertentu
 */
export function getQuestionBlueprint(q: Question, index: number): QuestionBlueprint {
  const def = DEFAULT_BLUEPRINT_MAP[q.id];

  const elemen = q.elemen || (def ? def.elemen : inferElemenFromTopic(q.topic));

  const levelKognitif: CognitiveLevel =
    q.levelKognitif || (def ? def.levelKognitif : inferLevelFromDifficulty(q.difficulty));

  const tujuanPembelajaran =
    q.tujuanPembelajaran ||
    (def
      ? def.tujuanPembelajaran
      : `Peserta didik mampu memahami dan menerapkan konsep ${q.topic} pada pembelajaran IPAS Kelas VI.`);

  const indikatorSoal =
    q.indikatorSoal ||
    (def
      ? def.indikatorSoal
      : `Disajikan pernyataan tentang ${q.topic}, peserta didik dapat menentukan jawaban yang tepat.`);

  const bobotSkor = q.bobot ?? (def ? def.bobotSkor : q.type === 'pgk' ? 2 : 1);

  return {
    questionId: q.id,
    noSoal: index + 1,
    elemen,
    tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal,
    levelKognitif,
    levelKognitifLabel: getCognitiveLevelLabel(levelKognitif),
    bentukSoal: getBentukSoalLabel(q.type),
    kunciJawaban: formatCorrectAnswer(q),
    bobotSkor,
    difficulty: q.difficulty,
  };
}

function inferElemenFromTopic(topic: string): string {
  const t = topic.toLowerCase();
  if (
    t.includes('sikap') ||
    t.includes('penerapan') ||
    t.includes('evaluasi') ||
    t.includes('refleksi') ||
    t.includes('kesimpulan') ||
    t.includes('perbandingan') ||
    t.includes('keteladanan')
  ) {
    return 'Keterampilan Proses';
  }
  return 'Pemahaman IPAS';
}

function inferLevelFromDifficulty(diff: Difficulty): CognitiveLevel {
  if (diff === 'Mudah') return 'L1';
  if (diff === 'Sukar') return 'L3';
  return 'L2';
}

/**
 * Menghitung rekapitulasi distribusi kisi-kisi soal
 */
export function getBlueprintStatistics(questions: Question[]) {
  const total = questions.length;
  const blueprints = questions.map((q, idx) => getQuestionBlueprint(q, idx));

  const elemenCountMap: Record<string, number> = {};
  const levelCountMap: Record<CognitiveLevel, number> = { L1: 0, L2: 0, L3: 0 };
  const diffCountMap: Record<Difficulty, number> = { Mudah: 0, Sedang: 0, Sukar: 0 };
  const typeCountMap: Record<string, number> = { pg: 0, pgk: 0, pgk_kategori: 0 };

  blueprints.forEach((bp, idx) => {
    elemenCountMap[bp.elemen] = (elemenCountMap[bp.elemen] || 0) + 1;
    levelCountMap[bp.levelKognitif] = (levelCountMap[bp.levelKognitif] || 0) + 1;
    const q = questions[idx];
    if (q) {
      diffCountMap[q.difficulty] = (diffCountMap[q.difficulty] || 0) + 1;
      typeCountMap[q.type] = (typeCountMap[q.type] || 0) + 1;
    }
  });

  const elemenDistribution = Object.entries(elemenCountMap).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  const levelDistribution = [
    {
      level: 'L1' as const,
      label: 'L1 (Pemahaman / C1-C2)',
      desc: 'Mengingat & Memahami konsep dasar',
      count: levelCountMap.L1,
      percentage: total > 0 ? Math.round((levelCountMap.L1 / total) * 100) : 0,
      color: 'blue',
    },
    {
      level: 'L2' as const,
      label: 'L2 (Aplikasi / C3)',
      desc: 'Menerapkan konsep pada konteks nyata',
      count: levelCountMap.L2,
      percentage: total > 0 ? Math.round((levelCountMap.L2 / total) * 100) : 0,
      color: 'emerald',
    },
    {
      level: 'L3' as const,
      label: 'L3 (Penalaran / C4-C6 HOTS)',
      desc: 'Menganalisis & memecahkan masalah kompleks',
      count: levelCountMap.L3,
      percentage: total > 0 ? Math.round((levelCountMap.L3 / total) * 100) : 0,
      color: 'amber',
    },
  ];

  const difficultyDistribution = [
    {
      difficulty: 'Mudah' as const,
      count: diffCountMap.Mudah,
      percentage: total > 0 ? Math.round((diffCountMap.Mudah / total) * 100) : 0,
      color: 'emerald',
    },
    {
      difficulty: 'Sedang' as const,
      count: diffCountMap.Sedang,
      percentage: total > 0 ? Math.round((diffCountMap.Sedang / total) * 100) : 0,
      color: 'blue',
    },
    {
      difficulty: 'Sukar' as const,
      count: diffCountMap.Sukar,
      percentage: total > 0 ? Math.round((diffCountMap.Sukar / total) * 100) : 0,
      color: 'rose',
    },
  ];

  const typeDistribution = [
    ...(typeCountMap.pg > 0
      ? [
          {
            type: 'pg',
            label:
              typeCountMap.pgk > 0
                ? 'Romawi I • Pilihan Ganda (1 Poin)'
                : 'Bagian A • Pilihan Ganda (1 Poin)',
            count: typeCountMap.pg,
            percentage: total > 0 ? Math.round((typeCountMap.pg / total) * 100) : 0,
          },
        ]
      : []),
    ...(typeCountMap.pgk > 0
      ? [
          {
            type: 'pgk',
            label: 'Romawi II • PG Kompleks (2 Poin)',
            count: typeCountMap.pgk,
            percentage: total > 0 ? Math.round((typeCountMap.pgk / total) * 100) : 0,
          },
        ]
      : []),
    ...(typeCountMap.pgk_kategori > 0
      ? [
          {
            type: 'pgk_kategori',
            label: 'Benar / Salah (PGK Kategori)',
            count: typeCountMap.pgk_kategori,
            percentage: total > 0 ? Math.round((typeCountMap.pgk_kategori / total) * 100) : 0,
          },
        ]
      : []),
  ];

  const maxTotalScore = blueprints.reduce((sum, bp) => sum + (bp.bobotSkor || 1), 0);

  return {
    total,
    maxTotalScore,
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}
