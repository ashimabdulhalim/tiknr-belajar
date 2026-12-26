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
  googleScriptUrl: "https://script.google.com/macros/s/AKfycbyhe3Y5lRtxGEcbPNbfW5pDTgfcluGMX0nv1zC6wOG3aMEl5x_JpttIHVE-_SHN0ppF/exec",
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
        babFolderIds: {
          "XI IPA 1": "1JI--UdNuZ45VML2btjo7rYe9TFhW3Mtb",
          "XI IPA 2": "1yt4b1H5n8bLPW0Tr180JRoWCviiqdBtb",
          "XI IPS 1": "189I8wbl9CGRJ_kivk9FSoojj0MOWIR0V",
          "XI IPS 2": "1t1DxP9bu3g1wljtmALokEy6dhDDP1Ob6"
        },
        tasks: [
          {
            id: "xi-canva-t1",
            label: "Tugas 1 (Poster Peduli Lingkungan)",
            folderIds: {
              "XI IPA 1": "1lG1W3qooYaSM2xnh3gPoSMrUf_iLs5oS",
              "XI IPA 2": "1ZBqBl1AF-j5aF1LZMvC2BWw_VENHX-fD",
              "XI IPS 1": "1MPplio9bu2Hwe_ODM3BpLk3MF33Fbv1K",
              "XI IPS 2": "1U5dh_DFWeUjMrI0ml_vGDztSNsksPnSM"
            }
          },
          {
            id: "xi-canva-t2",
            label: "Tugas 2 (Poster Kemerdekaan)",
            folderIds: {
              "XI IPA 1": "1dDsI0DksupM0tBcYIxWPILCQR5gJ46Vz",
              "XI IPA 2": "1PX_5am_sp6-8eFte4H7kpKDgjKxyI8Sz",
              "XI IPS 1": "145uNlf4-XQlFJ6Npzyhz2S0-2WHitTFF",
              "XI IPS 2": "10XKaS8ghPa0hxNPantnJLYvC6HbVx9Hf"
            }
          },
          {
            id: "xi-canva-t3",
            label: "Tugas 3 (Manipulasi)",
            folderIds: {
              "XI IPA 1": "1aos4-R2kNadrqIfjkirwFVNYX2eACK5j",
              "XI IPA 2": "1OJRF4__I9bBcUxcKPy-eRkXwoisDwVCh",
              "XI IPS 1": "1dmhmICBwVMctT_q8-g3Sy5L9SjH1Ry05",
              "XI IPS 2": "1C5CT_ty0ypDCYSJqio_r-FC3iYL7hhUS"
            }
          },
          {
            id: "xi-canva-t4",
            label: "Tugas 4 (Video Presentasi)",
            folderIds: {
              "XI IPA 1": "1RxY0XL1s_784eqY8ZjCST3fhWpEcTRDN",
              "XI IPA 2": "1w9BKxOD4W9LBHQqKLzDOyh-gjKaSi7PU",
              "XI IPS 1": "1yTZ_RtzlZCdGcJGsKos73rZCrgJEjKDK",
              "XI IPS 2": "1o4kr4Ieg74doDpPCF8_rdFfsMIl9wCPd"
            }
          }
        ]
      },
      {
        id: "xi-bab-2-capcut",
        label: "Bab 2: CapCut",
        driveFolderName: "Bab 2 Capcut",
        babFolderIds: {
          "XI IPA 1": "1xiCdBEHLMS9lcFGGV0a3zfIr7te5sClK",
          "XI IPA 2": "152yw4V6Jq9mMesaj-A0_qrnlhXraEcqt",
          "XI IPS 1": "1RYZtwLgzpuCgmzeub9hqj6mkTSny20Dg",
          "XI IPS 2": "1Ofw7W1n9cppjrtswaJ76teCoJepSjNAn"
        },
        tasks: [
          {
            id: "xi-capcut-t1",
            label: "Tugas 1 (Presentasi Kelompok)",
            folderIds: {
              "XI IPA 1": "1il8A_Q_cZzak9Vmgk9Kp4gwokeOyRg-p",
              "XI IPA 2": "1wTOIVSFPdCqkw9Ow0wKlksBILssXxPYN",
              "XI IPS 1": "1pn45ZQppZaQZhQlNaeHbeasWvkGDsAP9",
              "XI IPS 2": "19vq2CqzRBg5-n1NhxkL_m36Pnjo1j_NO"
            }
          },
          {
            id: "xi-capcut-t2",
            label: "Tugas 2 (Video Cinematic)",
            folderIds: {
              "XI IPA 1": "1JPWnnFcUfYPZOk27Y2iaWbV3n5rN8Oe_",
              "XI IPA 2": "1vfSex16y0mU56lbE-Ad8htBBCIiHaKqh",
              "XI IPS 1": "1MgjywtkJwSuIVLSuKbfx69TAP_7YP9yz",
              "XI IPS 2": "1AFZp2EMmEvNJW0--bJP086ZPgHoCT7Td"
            }
          },
          {
            id: "xi-capcut-t3",
            label: "Tugas 3 (Video Smart Creative)",
            folderIds: {
              "XI IPA 1": "1jc2YLoArMyN5-csfoXhQQSuxWSIQlbdC",
              "XI IPA 2": "1A5ehVJxYIxROwKx5DdX5hIJ7NiB6g_DF",
              "XI IPS 1": "1rbGHUz_ecNG__h1pPUfn0vDLbgUWNVyJ",
              "XI IPS 2": "12qQx6rcNOt7KzvzP9Wk3Z7bPZP--oIxB"
            }
          }
        ]
      },
      {
        id: "xi-bab-3-html",
        label: "Bab 3: HTML",
        driveFolderName: "Bab 3 Html",
        babFolderIds: {
          "XI IPA 1": "1QlPkk15jDWrZZWA0eao3x2Ku2xjHAI8z",
          "XI IPA 2": "1LuQc8ofB9nv-N_ZGI_tUdBgOMgLD0Pc2",
          "XI IPS 1": "1J_bzwvHq0aF67AF7deqdpC16N9-QrGS7",
          "XI IPS 2": "1QlCr_TThyH_JxNfgFKRKvXY0ZOnYY2Kg"
        },
        tasks: [
          {
            id: "xi-html-t1",
            label: "Tugas 1",
            folderIds: {
              "XI IPA 1": "1hg8xnj4nbI2F5avAVF_jzPMbPoOIaV7j",
              "XI IPA 2": "1GbXODZEJZhUvlWIQjmS3xNVBcJPhZM86",
              "XI IPS 1": "1yvzoxaQyVRBNYlJyZqHL5mCytpBlFvsS",
              "XI IPS 2": "17h8ZCoEh2-nZYt0cKQKmZIUpabd1sShB"
            }
          },
          {
            id: "xi-html-t2",
            label: "Tugas 2",
            folderIds: {
              "XI IPA 1": "1t3a3t-S0PTUDMd-FKbdIS2FPE1eZGFcL",
              "XI IPA 2": "15Rsn_uzdmJ6yC4QCBbqtc41XTwdKnMJf",
              "XI IPS 1": "1OZOuM_T18HtRfxcPxElx5Ku1cDJcRkr4",
              "XI IPS 2": "1IT5DV5y0kAR1eyVGkh-8QrrfKd629eQr"
            }
          },
          {
            id: "xi-html-t3",
            label: "Tugas 3",
            folderIds: {
              "XI IPA 1": "1GxZnAF6-aQvfYiHXO1VFhjoYNxCMo-eB",
              "XI IPA 2": "12NbGtJtup0SKaEZiEwwAimJcMzGBueSH",
              "XI IPS 1": "1VKt7QSZ594xKVOm_owWmzd3XM2YKmMKN",
              "XI IPS 2": "149zeNNowQ0rJTI5oGncGaKOM5_Mhbdkz"
            }
          },
          {
            id: "xi-html-t4",
            label: "Tugas 4",
            folderIds: {
              "XI IPA 1": "1oI9hov5L-LKWz6Tsqbkp-MNlU038qXIY",
              "XI IPA 2": "1U9OH2hgSIjysN4dSdc9op56ypnk2UaQS",
              "XI IPS 1": "1a2yM69febJQt-qgeQeEYve4oy9hBESqb",
              "XI IPS 2": "13XHg-oeA3xJ_BUhY8066CRgJ6IgRCyWW"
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
