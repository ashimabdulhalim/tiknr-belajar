// ============================================================================
// Konfigurasi Terpusat Upload Tugas & Mapping Folder Google Drive
// Ruang Kelas Digital — SMAIT Pesantren Nururrahman
//
// Panduan Pengisian:
// 1. Isi `googleScriptUrl` dengan URL Web App Google Apps Script (.../exec).
// 2. Untuk setiap tugas, isi `folderIds` per kelas dengan Folder ID Google Drive
//    yang sesuai (bagian akhir URL folder Drive: https://drive.google.com/drive/folders/<FOLDER_ID>).
// 3. Jika suatu tugas belum diisi Folder ID-nya (masih diawali "ISI_FOLDER_ID_"),
//    sistem otomatis membuatkan folder berjenjang:
//    Tugas TIK - SMAIT Pesantren Nururrahman / <Kelas> / <Bab> / <Judul Tugas>.
// ============================================================================

window.RKD_DRIVE_CONFIG = {
  googleScriptUrl: "",
  maxFileBytes: 15 * 1024 * 1024, // 15 MB
  allowedExtensions: [
    "pdf",
    "doc",
    "docx",
    "ppt",
    "pptx",
    "xls",
    "xlsx",
    "zip",
    "py",
    "html",
    "jpg",
    "jpeg",
    "png"
  ],

  grades: {
    "Kelas X": ["X1", "X2", "X3", "X4", "X5"],
    "Kelas XI": ["XI IPA 1", "XI IPA 2", "XI IPS 1", "XI IPS 2"],
    "Kelas XII": ["XII IPA 1", "XII IPA 2", "XII IPS 1", "XII IPS 2"]
  },

  catalog: {
    "Kelas X": [
      {
        id: "x-bab-1-informatika",
        label: "Bab 1: Informatika & Berpikir Komputasional",
        driveFolderName: "Bab 1 Informatika",
        tasks: [
          {
            id: "x-bab1-t1",
            label: "Tugas 1 (Berpikir Komputasional & Flowchart)",
            folderIds: {
              "X1": "ISI_FOLDER_ID_X1_BAB1_TUGAS1",
              "X2": "ISI_FOLDER_ID_X2_BAB1_TUGAS1",
              "X3": "ISI_FOLDER_ID_X3_BAB1_TUGAS1",
              "X4": "ISI_FOLDER_ID_X4_BAB1_TUGAS1",
              "X5": "ISI_FOLDER_ID_X5_BAB1_TUGAS1"
            }
          },
          {
            id: "x-bab1-t2",
            label: "Tugas 2 (Sistem Komputer & Bilangan Biner)",
            folderIds: {
              "X1": "ISI_FOLDER_ID_X1_BAB1_TUGAS2",
              "X2": "ISI_FOLDER_ID_X2_BAB1_TUGAS2",
              "X3": "ISI_FOLDER_ID_X3_BAB1_TUGAS2",
              "X4": "ISI_FOLDER_ID_X4_BAB1_TUGAS2",
              "X5": "ISI_FOLDER_ID_X5_BAB1_TUGAS2"
            }
          }
        ]
      },
      {
        id: "x-bab-2-office",
        label: "Bab 2: Pengolah Kata & Spreadsheet",
        driveFolderName: "Bab 2 Office & Spreadsheet",
        tasks: [
          {
            id: "x-bab2-t1",
            label: "Tugas 1 (Dokumen Ilmiah & Tata Letak)",
            folderIds: {
              "X1": "ISI_FOLDER_ID_X1_BAB2_TUGAS1",
              "X2": "ISI_FOLDER_ID_X2_BAB2_TUGAS1",
              "X3": "ISI_FOLDER_ID_X3_BAB2_TUGAS1",
              "X4": "ISI_FOLDER_ID_X4_BAB2_TUGAS1",
              "X5": "ISI_FOLDER_ID_X5_BAB2_TUGAS1"
            }
          },
          {
            id: "x-bab2-t2",
            label: "Tugas 2 (Pengolahan Data Spreadsheet)",
            folderIds: {
              "X1": "ISI_FOLDER_ID_X1_BAB2_TUGAS2",
              "X2": "ISI_FOLDER_ID_X2_BAB2_TUGAS2",
              "X3": "ISI_FOLDER_ID_X3_BAB2_TUGAS2",
              "X4": "ISI_FOLDER_ID_X4_BAB2_TUGAS2",
              "X5": "ISI_FOLDER_ID_X5_BAB2_TUGAS2"
            }
          }
        ]
      },
      {
        id: "x-bab-3-jaringan",
        label: "Bab 3: Jaringan Komputer & Algoritma Dasar",
        driveFolderName: "Bab 3 Jaringan & Algoritma",
        tasks: [
          {
            id: "x-bab3-t1",
            label: "Tugas 1 (Jaringan Internet & Keamanan Digital)",
            folderIds: {
              "X1": "ISI_FOLDER_ID_X1_BAB3_TUGAS1",
              "X2": "ISI_FOLDER_ID_X2_BAB3_TUGAS1",
              "X3": "ISI_FOLDER_ID_X3_BAB3_TUGAS1",
              "X4": "ISI_FOLDER_ID_X4_BAB3_TUGAS1",
              "X5": "ISI_FOLDER_ID_X5_BAB3_TUGAS1"
            }
          },
          {
            id: "x-bab3-t2",
            label: "Tugas 2 (Praktik Algoritma & Pemrograman Dasar)",
            folderIds: {
              "X1": "ISI_FOLDER_ID_X1_BAB3_TUGAS2",
              "X2": "ISI_FOLDER_ID_X2_BAB3_TUGAS2",
              "X3": "ISI_FOLDER_ID_X3_BAB3_TUGAS2",
              "X4": "ISI_FOLDER_ID_X4_BAB3_TUGAS2",
              "X5": "ISI_FOLDER_ID_X5_BAB3_TUGAS2"
            }
          }
        ]
      }
    ],

    "Kelas XI": [
      {
        id: "xi-bab-1-canva",
        label: "Bab 1: Canva",
        driveFolderName: "Bab 1 Canva",
        tasks: [
          {
            id: "xi-canva-t1",
            label: "Tugas 1 (Poster Peduli Lingkungan)",
            folderIds: {
              "XI IPA 1": "ISI_FOLDER_ID_XI_IPA1_CANVA_TUGAS1",
              "XI IPA 2": "ISI_FOLDER_ID_XI_IPA2_CANVA_TUGAS1",
              "XI IPS 1": "ISI_FOLDER_ID_XI_IPS1_CANVA_TUGAS1",
              "XI IPS 2": "ISI_FOLDER_ID_XI_IPS2_CANVA_TUGAS1"
            }
          },
          {
            id: "xi-canva-t2",
            label: "Tugas 2 (Poster Kemerdekaan)",
            folderIds: {
              "XI IPA 1": "ISI_FOLDER_ID_XI_IPA1_CANVA_TUGAS2",
              "XI IPA 2": "ISI_FOLDER_ID_XI_IPA2_CANVA_TUGAS2",
              "XI IPS 1": "ISI_FOLDER_ID_XI_IPS1_CANVA_TUGAS2",
              "XI IPS 2": "ISI_FOLDER_ID_XI_IPS2_CANVA_TUGAS2"
            }
          },
          {
            id: "xi-canva-t3",
            label: "Tugas 3 (Manipulasi)",
            folderIds: {
              "XI IPA 1": "ISI_FOLDER_ID_XI_IPA1_CANVA_TUGAS3",
              "XI IPA 2": "ISI_FOLDER_ID_XI_IPA2_CANVA_TUGAS3",
              "XI IPS 1": "ISI_FOLDER_ID_XI_IPS1_CANVA_TUGAS3",
              "XI IPS 2": "ISI_FOLDER_ID_XI_IPS2_CANVA_TUGAS3"
            }
          },
          {
            id: "xi-canva-t4",
            label: "Tugas 4 (Video Presentasi)",
            folderIds: {
              "XI IPA 1": "ISI_FOLDER_ID_XI_IPA1_CANVA_TUGAS4",
              "XI IPA 2": "ISI_FOLDER_ID_XI_IPA2_CANVA_TUGAS4",
              "XI IPS 1": "ISI_FOLDER_ID_XI_IPS1_CANVA_TUGAS4",
              "XI IPS 2": "ISI_FOLDER_ID_XI_IPS2_CANVA_TUGAS4"
            }
          }
        ]
      },
      {
        id: "xi-bab-2-capcut",
        label: "Bab 2: CapCut",
        driveFolderName: "Bab 2 Capcut",
        tasks: [
          {
            id: "xi-capcut-t1",
            label: "Tugas 1 (Presentasi Kelompok)",
            folderIds: {
              "XI IPA 1": "ISI_FOLDER_ID_XI_IPA1_CAPCUT_TUGAS1",
              "XI IPA 2": "ISI_FOLDER_ID_XI_IPA2_CAPCUT_TUGAS1",
              "XI IPS 1": "ISI_FOLDER_ID_XI_IPS1_CAPCUT_TUGAS1",
              "XI IPS 2": "ISI_FOLDER_ID_XI_IPS2_CAPCUT_TUGAS1"
            }
          },
          {
            id: "xi-capcut-t2",
            label: "Tugas 2 (Video Cinematic)",
            folderIds: {
              "XI IPA 1": "ISI_FOLDER_ID_XI_IPA1_CAPCUT_TUGAS2",
              "XI IPA 2": "ISI_FOLDER_ID_XI_IPA2_CAPCUT_TUGAS2",
              "XI IPS 1": "ISI_FOLDER_ID_XI_IPS1_CAPCUT_TUGAS2",
              "XI IPS 2": "ISI_FOLDER_ID_XI_IPS2_CAPCUT_TUGAS2"
            }
          },
          {
            id: "xi-capcut-t3",
            label: "Tugas 3 (Video Smart Creative)",
            folderIds: {
              "XI IPA 1": "ISI_FOLDER_ID_XI_IPA1_CAPCUT_TUGAS3",
              "XI IPA 2": "ISI_FOLDER_ID_XI_IPA2_CAPCUT_TUGAS3",
              "XI IPS 1": "ISI_FOLDER_ID_XI_IPS1_CAPCUT_TUGAS3",
              "XI IPS 2": "ISI_FOLDER_ID_XI_IPS2_CAPCUT_TUGAS3"
            }
          }
        ]
      },
      {
        id: "xi-bab-3-html",
        label: "Bab 3: HTML",
        driveFolderName: "Bab 3 Html",
        tasks: [
          {
            id: "xi-html-t1",
            label: "Tugas 1 (Struktur Dasar Halaman Web HTML)",
            folderIds: {
              "XI IPA 1": "ISI_FOLDER_ID_XI_IPA1_HTML_TUGAS1",
              "XI IPA 2": "ISI_FOLDER_ID_XI_IPA2_HTML_TUGAS1",
              "XI IPS 1": "ISI_FOLDER_ID_XI_IPS1_HTML_TUGAS1",
              "XI IPS 2": "ISI_FOLDER_ID_XI_IPS2_HTML_TUGAS1"
            }
          },
          {
            id: "xi-html-t2",
            label: "Tugas 2 (Formulir, Tautan & Media HTML)",
            folderIds: {
              "XI IPA 1": "ISI_FOLDER_ID_XI_IPA1_HTML_TUGAS2",
              "XI IPA 2": "ISI_FOLDER_ID_XI_IPA2_HTML_TUGAS2",
              "XI IPS 1": "ISI_FOLDER_ID_XI_IPS1_HTML_TUGAS2",
              "XI IPS 2": "ISI_FOLDER_ID_XI_IPS2_HTML_TUGAS2"
            }
          }
        ]
      }
    ],

    "Kelas XII": [
      {
        id: "xii-bab-1-web-db",
        label: "Bab 1: Pengembangan Web & Basis Data",
        driveFolderName: "Bab 1 Web & Basis Data",
        tasks: [
          {
            id: "xii-bab1-t1",
            label: "Tugas 1 (Halaman Web Dinamis & Layout)",
            folderIds: {
              "XII IPA 1": "ISI_FOLDER_ID_XII_IPA1_BAB1_TUGAS1",
              "XII IPA 2": "ISI_FOLDER_ID_XII_IPA2_BAB1_TUGAS1",
              "XII IPS 1": "ISI_FOLDER_ID_XII_IPS1_BAB1_TUGAS1",
              "XII IPS 2": "ISI_FOLDER_ID_XII_IPS2_BAB1_TUGAS1"
            }
          },
          {
            id: "xii-bab1-t2",
            label: "Tugas 2 (Perancangan Basis Data)",
            folderIds: {
              "XII IPA 1": "ISI_FOLDER_ID_XII_IPA1_BAB1_TUGAS2",
              "XII IPA 2": "ISI_FOLDER_ID_XII_IPA2_BAB1_TUGAS2",
              "XII IPS 1": "ISI_FOLDER_ID_XII_IPS1_BAB1_TUGAS2",
              "XII IPS 2": "ISI_FOLDER_ID_XII_IPS2_BAB1_TUGAS2"
            }
          }
        ]
      },
      {
        id: "xii-bab-2-proyek",
        label: "Bab 2: Proyek Digital & Portofolio Akhir",
        driveFolderName: "Bab 2 Proyek Portofolio",
        tasks: [
          {
            id: "xii-bab2-t1",
            label: "Tugas 1 (Proposal & Rancangan Proyek)",
            folderIds: {
              "XII IPA 1": "ISI_FOLDER_ID_XII_IPA1_BAB2_TUGAS1",
              "XII IPA 2": "ISI_FOLDER_ID_XII_IPA2_BAB2_TUGAS1",
              "XII IPS 1": "ISI_FOLDER_ID_XII_IPS1_BAB2_TUGAS1",
              "XII IPS 2": "ISI_FOLDER_ID_XII_IPS2_BAB2_TUGAS1"
            }
          },
          {
            id: "xii-bab2-t2",
            label: "Tugas 2 (Karya Final Portofolio TIK)",
            folderIds: {
              "XII IPA 1": "ISI_FOLDER_ID_XII_IPA1_BAB2_TUGAS2",
              "XII IPA 2": "ISI_FOLDER_ID_XII_IPA2_BAB2_TUGAS2",
              "XII IPS 1": "ISI_FOLDER_ID_XII_IPS1_BAB2_TUGAS2",
              "XII IPS 2": "ISI_FOLDER_ID_XII_IPS2_BAB2_TUGAS2"
            }
          }
        ]
      }
    ]
  }
};
