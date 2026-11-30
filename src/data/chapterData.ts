// Learning content for CBSE Classes 10–12, generated from NCERT textbooks.
// PDFs link directly to ncert.nic.in; videos are public YouTube lessons (embeddable).
// Class 10: Mathematics, Science, English, Hindi, Social Studies. Classes 11–12: Physics, Chemistry, Mathematics.

export interface ChapterVideo {
  id: string;
  title: string;
  url: string;
  thumbnail: string;
  duration: string;
  channel?: string;
}

export interface ChapterPdf {
  id: string;
  title: string;
  url: string;
  size: string;
  pages?: number;
}

export interface Chapter {
  id: string;
  title: string;
  description: string;
  number: number;
  book?: string;
  videos: ChapterVideo[];
  pdfs: ChapterPdf[];
  topics: string[];
}

export interface SubjectChapters {
  [subject: string]: {
    [classNumber: string]: Chapter[];
  };
}

export const SUPPORTED_BOARD = 'CBSE';
export const SUPPORTED_CLASSES = ['10', '11', '12'];

export const chapterData: SubjectChapters = {
  "mathematics": {
    "10": [
      {
        "id": "jemh101",
        "number": 1,
        "title": "Real Numbers",
        "description": "NCERT Mathematics – Chapter 1",
        "book": "Mathematics",
        "topics": [
          "The Fundamental Theorem of Arithmetic",
          "Revisiting Irrational Numbers"
        ],
        "videos": [
          {
            "id": "SvqwPxXmOR8",
            "title": "REAL NUMBERS || FULL CHAPTER 1 NCERT || CBSE CLASS 10 MATH",
            "url": "https://www.youtube.com/watch?v=SvqwPxXmOR8",
            "thumbnail": "https://i.ytimg.com/vi/SvqwPxXmOR8/hqdefault.jpg",
            "duration": "",
            "channel": "EduMantra- By Motion"
          }
        ],
        "pdfs": [
          {
            "id": "jemh101",
            "title": "NCERT Textbook – Real Numbers",
            "url": "https://ncert.nic.in/textbook/pdf/jemh101.pdf",
            "size": "1.5 MB"
          },
          {
            "id": "jemh1dd",
            "title": "Full NCERT book – Mathematics (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jemh1dd.zip",
            "size": "31.1 MB"
          }
        ]
      },
      {
        "id": "jemh102",
        "number": 2,
        "title": "Polynomials",
        "description": "NCERT Mathematics – Chapter 2",
        "book": "Mathematics",
        "topics": [
          "Geometrical Meaning of the Zeroes of a Polynomial",
          "Relationship between Zeroes and Coefficients of a Polynomial"
        ],
        "videos": [
          {
            "id": "-0tloW3dKfs",
            "title": "POLYNOMIALS || FULL CHAPTER 2 -  NCERT || CBSE CLASS 10 MATH",
            "url": "https://www.youtube.com/watch?v=-0tloW3dKfs",
            "thumbnail": "https://i.ytimg.com/vi/-0tloW3dKfs/hqdefault.jpg",
            "duration": "",
            "channel": "EduMantra- By Motion"
          }
        ],
        "pdfs": [
          {
            "id": "jemh102",
            "title": "NCERT Textbook – Polynomials",
            "url": "https://ncert.nic.in/textbook/pdf/jemh102.pdf",
            "size": "1.6 MB"
          },
          {
            "id": "jemh1dd",
            "title": "Full NCERT book – Mathematics (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jemh1dd.zip",
            "size": "31.1 MB"
          }
        ]
      },
      {
        "id": "jemh103",
        "number": 3,
        "title": "Pair of Linear Equations in Two Variables",
        "description": "NCERT Mathematics – Chapter 3",
        "book": "Mathematics",
        "topics": [
          "Graphical Method of Solution of a Pair of Linear Equations",
          "Algebraic Methods of Solving a Pair of Linear Equations"
        ],
        "videos": [
          {
            "id": "tVTKTG49eJI",
            "title": "LINEAR EQUATION IN TWO VARIABLE || FULL CHAPTER 3 -  NCERT || CBSE CLASS 10 MATH",
            "url": "https://www.youtube.com/watch?v=tVTKTG49eJI",
            "thumbnail": "https://i.ytimg.com/vi/tVTKTG49eJI/hqdefault.jpg",
            "duration": "",
            "channel": "EduMantra- By Motion"
          }
        ],
        "pdfs": [
          {
            "id": "jemh103",
            "title": "NCERT Textbook – Pair of Linear Equations in Two Variables",
            "url": "https://ncert.nic.in/textbook/pdf/jemh103.pdf",
            "size": "2.0 MB"
          },
          {
            "id": "jemh1dd",
            "title": "Full NCERT book – Mathematics (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jemh1dd.zip",
            "size": "31.1 MB"
          }
        ]
      },
      {
        "id": "jemh104",
        "number": 4,
        "title": "Quadratic Equations",
        "description": "NCERT Mathematics – Chapter 4",
        "book": "Mathematics",
        "topics": [
          "Quadratic Equations",
          "Solution of a Quadratic Equation by Factorisation",
          "Nature of Roots"
        ],
        "videos": [
          {
            "id": "qlwAw-nFF1E",
            "title": "QUADRARTIC EQUATIONS - CLASS 10 || ONE SHOT - LIVE SESSION || NCERT FULL CHAPTER 4",
            "url": "https://www.youtube.com/watch?v=qlwAw-nFF1E",
            "thumbnail": "https://i.ytimg.com/vi/qlwAw-nFF1E/hqdefault.jpg",
            "duration": "",
            "channel": "EduMantra- By Motion"
          }
        ],
        "pdfs": [
          {
            "id": "jemh104",
            "title": "NCERT Textbook – Quadratic Equations",
            "url": "https://ncert.nic.in/textbook/pdf/jemh104.pdf",
            "size": "1.4 MB"
          },
          {
            "id": "jemh1dd",
            "title": "Full NCERT book – Mathematics (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jemh1dd.zip",
            "size": "31.1 MB"
          }
        ]
      },
      {
        "id": "jemh105",
        "number": 5,
        "title": "Arithmetic Progressions",
        "description": "NCERT Mathematics – Chapter 5",
        "book": "Mathematics",
        "topics": [
          "Arithmetic Progressions",
          "nth Term of an AP",
          "Sum of First n Terms of an AP"
        ],
        "videos": [
          {
            "id": "5cvri8eMR2c",
            "title": "ARITHMETIC PROGRESSION CLASS 10 || ONE SHOT - LIVE SESSION || NCERT FULL CHAPTER 5",
            "url": "https://www.youtube.com/watch?v=5cvri8eMR2c",
            "thumbnail": "https://i.ytimg.com/vi/5cvri8eMR2c/hqdefault.jpg",
            "duration": "",
            "channel": "EduMantra- By Motion"
          }
        ],
        "pdfs": [
          {
            "id": "jemh105",
            "title": "NCERT Textbook – Arithmetic Progressions",
            "url": "https://ncert.nic.in/textbook/pdf/jemh105.pdf",
            "size": "2.2 MB"
          },
          {
            "id": "jemh1dd",
            "title": "Full NCERT book – Mathematics (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jemh1dd.zip",
            "size": "31.1 MB"
          }
        ]
      },
      {
        "id": "jemh106",
        "number": 6,
        "title": "Triangles",
        "description": "NCERT Mathematics – Chapter 6",
        "book": "Mathematics",
        "topics": [
          "Similar Figures",
          "Similarity of Triangles",
          "Criteria for Similarity of Triangles"
        ],
        "videos": [
          {
            "id": "JMfppNAyPio",
            "title": "TRIANGLES || FULL CHAPTER 6 -  NCERT || CBSE CLASS 10 MATH",
            "url": "https://www.youtube.com/watch?v=JMfppNAyPio",
            "thumbnail": "https://i.ytimg.com/vi/JMfppNAyPio/hqdefault.jpg",
            "duration": "",
            "channel": "EduMantra- By Motion"
          }
        ],
        "pdfs": [
          {
            "id": "jemh106",
            "title": "NCERT Textbook – Triangles",
            "url": "https://ncert.nic.in/textbook/pdf/jemh106.pdf",
            "size": "2.7 MB"
          },
          {
            "id": "jemh1dd",
            "title": "Full NCERT book – Mathematics (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jemh1dd.zip",
            "size": "31.1 MB"
          }
        ]
      },
      {
        "id": "jemh107",
        "number": 7,
        "title": "Coordinate Geometry",
        "description": "NCERT Mathematics – Chapter 7",
        "book": "Mathematics",
        "topics": [
          "Distance Formula",
          "Section Formula"
        ],
        "videos": [
          {
            "id": "y70WNLZtIP8",
            "title": "COORDINATE GEOMETRY || FULL CHAPTER - ONE SHOT || CLASS 10 CBSE NCERT MATH",
            "url": "https://www.youtube.com/watch?v=y70WNLZtIP8",
            "thumbnail": "https://i.ytimg.com/vi/y70WNLZtIP8/hqdefault.jpg",
            "duration": "",
            "channel": "EduMantra- By Motion"
          }
        ],
        "pdfs": [
          {
            "id": "jemh107",
            "title": "NCERT Textbook – Coordinate Geometry",
            "url": "https://ncert.nic.in/textbook/pdf/jemh107.pdf",
            "size": "2.1 MB"
          },
          {
            "id": "jemh1dd",
            "title": "Full NCERT book – Mathematics (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jemh1dd.zip",
            "size": "31.1 MB"
          }
        ]
      },
      {
        "id": "jemh108",
        "number": 8,
        "title": "Introduction to Trigonometry",
        "description": "NCERT Mathematics – Chapter 8",
        "book": "Mathematics",
        "topics": [
          "Trigonometric Ratios",
          "Trigonometric Ratios of Some Specific Angles",
          "Trigonometric Identities"
        ],
        "videos": [
          {
            "id": "MtYy2aCMaRg",
            "title": "INTRODUCTION TO TRIGONOMETRY FULL CHAPTER - CLASS 10 || ONE SHOT - LIVE SESSION || NCERT CHAPTER 8",
            "url": "https://www.youtube.com/watch?v=MtYy2aCMaRg",
            "thumbnail": "https://i.ytimg.com/vi/MtYy2aCMaRg/hqdefault.jpg",
            "duration": "",
            "channel": "EduMantra- By Motion"
          }
        ],
        "pdfs": [
          {
            "id": "jemh108",
            "title": "NCERT Textbook – Introduction to Trigonometry",
            "url": "https://ncert.nic.in/textbook/pdf/jemh108.pdf",
            "size": "2.1 MB"
          },
          {
            "id": "jemh1dd",
            "title": "Full NCERT book – Mathematics (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jemh1dd.zip",
            "size": "31.1 MB"
          }
        ]
      },
      {
        "id": "jemh109",
        "number": 9,
        "title": "Some Applications of Trigonometry",
        "description": "NCERT Mathematics – Chapter 9",
        "book": "Mathematics",
        "topics": [
          "Heights and Distances"
        ],
        "videos": [
          {
            "id": "lVKyHzcxgf4",
            "title": "APPLICATION OF TRIGONOMETRY || ONE SHOT - LIVE SESSION || NCERT FULL CHAPTER 9",
            "url": "https://www.youtube.com/watch?v=lVKyHzcxgf4",
            "thumbnail": "https://i.ytimg.com/vi/lVKyHzcxgf4/hqdefault.jpg",
            "duration": "",
            "channel": "EduMantra- By Motion"
          }
        ],
        "pdfs": [
          {
            "id": "jemh109",
            "title": "NCERT Textbook – Some Applications of Trigonometry",
            "url": "https://ncert.nic.in/textbook/pdf/jemh109.pdf",
            "size": "1.8 MB"
          },
          {
            "id": "jemh1dd",
            "title": "Full NCERT book – Mathematics (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jemh1dd.zip",
            "size": "31.1 MB"
          }
        ]
      },
      {
        "id": "jemh110",
        "number": 10,
        "title": "Circles",
        "description": "NCERT Mathematics – Chapter 10",
        "book": "Mathematics",
        "topics": [
          "Tangent to a Circle",
          "Number of Tangents from a Point on a Circle"
        ],
        "videos": [
          {
            "id": "2s9o6OS8mS0",
            "title": "CIRCLES || ONE SHOT - LIVE SESSION || NCERT FULL CHAPTER 10",
            "url": "https://www.youtube.com/watch?v=2s9o6OS8mS0",
            "thumbnail": "https://i.ytimg.com/vi/2s9o6OS8mS0/hqdefault.jpg",
            "duration": "",
            "channel": "EduMantra- By Motion"
          }
        ],
        "pdfs": [
          {
            "id": "jemh110",
            "title": "NCERT Textbook – Circles",
            "url": "https://ncert.nic.in/textbook/pdf/jemh110.pdf",
            "size": "1.3 MB"
          },
          {
            "id": "jemh1dd",
            "title": "Full NCERT book – Mathematics (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jemh1dd.zip",
            "size": "31.1 MB"
          }
        ]
      },
      {
        "id": "jemh111",
        "number": 11,
        "title": "Areas Related to Circles",
        "description": "NCERT Mathematics – Chapter 11",
        "book": "Mathematics",
        "topics": [
          "Areas of Sector and Segment of a Circle"
        ],
        "videos": [
          {
            "id": "IWh9oFIVvaY",
            "title": "AREAS RELATED TO CIRCLES - CLASS 10 || ONE SHOT - LIVE SESSION || NCERT FULL CHAPTER 12",
            "url": "https://www.youtube.com/watch?v=IWh9oFIVvaY",
            "thumbnail": "https://i.ytimg.com/vi/IWh9oFIVvaY/hqdefault.jpg",
            "duration": "",
            "channel": "EduMantra- By Motion"
          }
        ],
        "pdfs": [
          {
            "id": "jemh111",
            "title": "NCERT Textbook – Areas Related to Circles",
            "url": "https://ncert.nic.in/textbook/pdf/jemh111.pdf",
            "size": "1.2 MB"
          },
          {
            "id": "jemh1dd",
            "title": "Full NCERT book – Mathematics (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jemh1dd.zip",
            "size": "31.1 MB"
          }
        ]
      },
      {
        "id": "jemh112",
        "number": 12,
        "title": "Surface Areas and Volumes",
        "description": "NCERT Mathematics – Chapter 12",
        "book": "Mathematics",
        "topics": [
          "Surface Area of a Combination of Solids",
          "Volume of a Combination of Solids"
        ],
        "videos": [
          {
            "id": "SXGJkheCYw8",
            "title": "SURFACE AREA AND VOLUME - CLASS 10 || ONE SHOT - LIVE SESSION || NCERT FULL CHAPTER 13",
            "url": "https://www.youtube.com/watch?v=SXGJkheCYw8",
            "thumbnail": "https://i.ytimg.com/vi/SXGJkheCYw8/hqdefault.jpg",
            "duration": "",
            "channel": "EduMantra- By Motion"
          }
        ],
        "pdfs": [
          {
            "id": "jemh112",
            "title": "NCERT Textbook – Surface Areas and Volumes",
            "url": "https://ncert.nic.in/textbook/pdf/jemh112.pdf",
            "size": "1.5 MB"
          },
          {
            "id": "jemh1dd",
            "title": "Full NCERT book – Mathematics (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jemh1dd.zip",
            "size": "31.1 MB"
          }
        ]
      },
      {
        "id": "jemh113",
        "number": 13,
        "title": "Statistics",
        "description": "NCERT Mathematics – Chapter 13",
        "book": "Mathematics",
        "topics": [
          "Mean of Grouped Data",
          "Mode of Grouped Data",
          "Median of Grouped Data"
        ],
        "videos": [
          {
            "id": "LQAAIzTCSO8",
            "title": "STATISTICS - CLASS 10 || ONE SHOT - LIVE SESSION || NCERT FULL CHAPTER 14",
            "url": "https://www.youtube.com/watch?v=LQAAIzTCSO8",
            "thumbnail": "https://i.ytimg.com/vi/LQAAIzTCSO8/hqdefault.jpg",
            "duration": "",
            "channel": "EduMantra- By Motion"
          }
        ],
        "pdfs": [
          {
            "id": "jemh113",
            "title": "NCERT Textbook – Statistics",
            "url": "https://ncert.nic.in/textbook/pdf/jemh113.pdf",
            "size": "2.7 MB"
          },
          {
            "id": "jemh1dd",
            "title": "Full NCERT book – Mathematics (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jemh1dd.zip",
            "size": "31.1 MB"
          }
        ]
      },
      {
        "id": "jemh114",
        "number": 14,
        "title": "Probability",
        "description": "NCERT Mathematics – Chapter 14",
        "book": "Mathematics",
        "topics": [
          "Probability — A Theoretical Approach"
        ],
        "videos": [
          {
            "id": "SHrbK8i5IKc",
            "title": "PROBABILITY - CLASS 10 || ONE SHOT - LIVE SESSION || NCERT FULL CHAPTER 15",
            "url": "https://www.youtube.com/watch?v=SHrbK8i5IKc",
            "thumbnail": "https://i.ytimg.com/vi/SHrbK8i5IKc/hqdefault.jpg",
            "duration": "",
            "channel": "EduMantra- By Motion"
          }
        ],
        "pdfs": [
          {
            "id": "jemh114",
            "title": "NCERT Textbook – Probability",
            "url": "https://ncert.nic.in/textbook/pdf/jemh114.pdf",
            "size": "1.8 MB"
          },
          {
            "id": "jemh1dd",
            "title": "Full NCERT book – Mathematics (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jemh1dd.zip",
            "size": "31.1 MB"
          }
        ]
      }
    ],
    "11": [
      {
        "id": "kemh101",
        "number": 1,
        "title": "Sets",
        "description": "NCERT Mathematics – Chapter 1",
        "book": "Mathematics",
        "topics": [
          "Sets and their Representations",
          "The Empty Set",
          "Finite and Infinite Sets",
          "Equal Sets",
          "Subsets"
        ],
        "videos": [
          {
            "id": "sxbdfIOaUQw",
            "title": "Sets Class 11 One Shot 🔥 | NCERT + All Concepts + PYQs | Maths Chapter 1",
            "url": "https://www.youtube.com/watch?v=sxbdfIOaUQw",
            "thumbnail": "https://i.ytimg.com/vi/sxbdfIOaUQw/hqdefault.jpg",
            "duration": "",
            "channel": "PW Class 11 Science"
          }
        ],
        "pdfs": [
          {
            "id": "kemh101",
            "title": "NCERT Textbook – Sets",
            "url": "https://ncert.nic.in/textbook/pdf/kemh101.pdf",
            "size": "2.1 MB"
          },
          {
            "id": "kemh1dd",
            "title": "Full NCERT book – Mathematics (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/kemh1dd.zip",
            "size": "34.5 MB"
          }
        ]
      },
      {
        "id": "kemh102",
        "number": 2,
        "title": "Relations and Functions",
        "description": "NCERT Mathematics – Chapter 2",
        "book": "Mathematics",
        "topics": [
          "Cartesian Product of Sets",
          "Relations",
          "Functions"
        ],
        "videos": [
          {
            "id": "HIpBm6yzfns",
            "title": "Relation And Function Class 11 One Shot 🔥| All Concepts + NCERT + PYQs | Maths Chapter 2",
            "url": "https://www.youtube.com/watch?v=HIpBm6yzfns",
            "thumbnail": "https://i.ytimg.com/vi/HIpBm6yzfns/hqdefault.jpg",
            "duration": "",
            "channel": "PW Class 11 Science"
          }
        ],
        "pdfs": [
          {
            "id": "kemh102",
            "title": "NCERT Textbook – Relations and Functions",
            "url": "https://ncert.nic.in/textbook/pdf/kemh102.pdf",
            "size": "2.0 MB"
          },
          {
            "id": "kemh1dd",
            "title": "Full NCERT book – Mathematics (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/kemh1dd.zip",
            "size": "34.5 MB"
          }
        ]
      },
      {
        "id": "kemh103",
        "number": 3,
        "title": "Trigonometric Functions",
        "description": "NCERT Mathematics – Chapter 3",
        "book": "Mathematics",
        "topics": [
          "Angles",
          "Trigonometric Functions",
          "Trigonometric Functions of Sum and Difference of Two Angles"
        ],
        "videos": [
          {
            "id": "k3J80Wjn6bo",
            "title": "Trigonometric Function Class 11 Full Chapter | Class 11 Maths Chapter 3 | Vijay Sir @VedantuMath",
            "url": "https://www.youtube.com/watch?v=k3J80Wjn6bo",
            "thumbnail": "https://i.ytimg.com/vi/k3J80Wjn6bo/hqdefault.jpg",
            "duration": "",
            "channel": "Vedantu JEE Made Ejee"
          }
        ],
        "pdfs": [
          {
            "id": "kemh103",
            "title": "NCERT Textbook – Trigonometric Functions",
            "url": "https://ncert.nic.in/textbook/pdf/kemh103.pdf",
            "size": "2.9 MB"
          },
          {
            "id": "kemh1dd",
            "title": "Full NCERT book – Mathematics (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/kemh1dd.zip",
            "size": "34.5 MB"
          }
        ]
      },
      {
        "id": "kemh104",
        "number": 4,
        "title": "Complex Numbers and Quadratic Equations",
        "description": "NCERT Mathematics – Chapter 4",
        "book": "Mathematics",
        "topics": [
          "Complex Numbers",
          "Algebra of Complex Numbers",
          "The Modulus and the Conjugate of a Complex Number",
          "Argand Plane and Polar Representation"
        ],
        "videos": [
          {
            "id": "3vOTEeBlp-c",
            "title": "Complex Numbers & Quadratic Equations Class 11 Full Chapter | Class 11 Maths Chapter 4 | Vijay Sir",
            "url": "https://www.youtube.com/watch?v=3vOTEeBlp-c",
            "thumbnail": "https://i.ytimg.com/vi/3vOTEeBlp-c/hqdefault.jpg",
            "duration": "",
            "channel": "Vedantu JEE Made Ejee"
          }
        ],
        "pdfs": [
          {
            "id": "kemh104",
            "title": "NCERT Textbook – Complex Numbers and Quadratic Equations",
            "url": "https://ncert.nic.in/textbook/pdf/kemh104.pdf",
            "size": "1.5 MB"
          },
          {
            "id": "kemh1dd",
            "title": "Full NCERT book – Mathematics (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/kemh1dd.zip",
            "size": "34.5 MB"
          }
        ]
      },
      {
        "id": "kemh105",
        "number": 5,
        "title": "Linear Inequalities",
        "description": "NCERT Mathematics – Chapter 5",
        "book": "Mathematics",
        "topics": [
          "Inequalities"
        ],
        "videos": [
          {
            "id": "SyhzG1ok31Y",
            "title": "Linear Inequalities Class 11 One Shot 🔥 | All Concepts + NCERT | Class 11 Maths Chapter 5",
            "url": "https://www.youtube.com/watch?v=SyhzG1ok31Y",
            "thumbnail": "https://i.ytimg.com/vi/SyhzG1ok31Y/hqdefault.jpg",
            "duration": "",
            "channel": "PW Class 11 Science"
          }
        ],
        "pdfs": [
          {
            "id": "kemh105",
            "title": "NCERT Textbook – Linear Inequalities",
            "url": "https://ncert.nic.in/textbook/pdf/kemh105.pdf",
            "size": "1.3 MB"
          },
          {
            "id": "kemh1dd",
            "title": "Full NCERT book – Mathematics (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/kemh1dd.zip",
            "size": "34.5 MB"
          }
        ]
      },
      {
        "id": "kemh106",
        "number": 6,
        "title": "Permutations and Combinations",
        "description": "NCERT Mathematics – Chapter 6",
        "book": "Mathematics",
        "topics": [
          "Fundamental Principle of Counting",
          "Permutations",
          "Combinations"
        ],
        "videos": [
          {
            "id": "9m9MztXSd1Y",
            "title": "Permutations & Combinations Class 11 Full Chapter | Class 11 Maths Chapter 6 | Vijay Sir@VedantuMath",
            "url": "https://www.youtube.com/watch?v=9m9MztXSd1Y",
            "thumbnail": "https://i.ytimg.com/vi/9m9MztXSd1Y/hqdefault.jpg",
            "duration": "",
            "channel": "Vedantu JEE Made Ejee"
          }
        ],
        "pdfs": [
          {
            "id": "kemh106",
            "title": "NCERT Textbook – Permutations and Combinations",
            "url": "https://ncert.nic.in/textbook/pdf/kemh106.pdf",
            "size": "2.3 MB"
          },
          {
            "id": "kemh1dd",
            "title": "Full NCERT book – Mathematics (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/kemh1dd.zip",
            "size": "34.5 MB"
          }
        ]
      },
      {
        "id": "kemh107",
        "number": 7,
        "title": "Binomial Theorem",
        "description": "NCERT Mathematics – Chapter 7",
        "book": "Mathematics",
        "topics": [
          "Binomial Theorem for Positive Integral Indices"
        ],
        "videos": [
          {
            "id": "NaUh4BlJ-6w",
            "title": "Binomial Theorem Class 11 One Shot 🔥 | All Concepts + NCERT | Class 11 Maths Chapter 7",
            "url": "https://www.youtube.com/watch?v=NaUh4BlJ-6w",
            "thumbnail": "https://i.ytimg.com/vi/NaUh4BlJ-6w/hqdefault.jpg",
            "duration": "",
            "channel": "PW Class 11 Science"
          }
        ],
        "pdfs": [
          {
            "id": "kemh107",
            "title": "NCERT Textbook – Binomial Theorem",
            "url": "https://ncert.nic.in/textbook/pdf/kemh107.pdf",
            "size": "1.2 MB"
          },
          {
            "id": "kemh1dd",
            "title": "Full NCERT book – Mathematics (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/kemh1dd.zip",
            "size": "34.5 MB"
          }
        ]
      },
      {
        "id": "kemh108",
        "number": 8,
        "title": "Sequences and Series",
        "description": "NCERT Mathematics – Chapter 8",
        "book": "Mathematics",
        "topics": [
          "Sequences",
          "Series",
          "Geometric Progression (G.P.)",
          "Relationship Between A.M. and G.M"
        ],
        "videos": [
          {
            "id": "Y-TJnwweNuQ",
            "title": "Sequence And Series Class 11 One Shot 🔥 | All Concepts + NCERT | Class 11 Maths Chapter 8",
            "url": "https://www.youtube.com/watch?v=Y-TJnwweNuQ",
            "thumbnail": "https://i.ytimg.com/vi/Y-TJnwweNuQ/hqdefault.jpg",
            "duration": "",
            "channel": "PW Class 11 Science"
          }
        ],
        "pdfs": [
          {
            "id": "kemh108",
            "title": "NCERT Textbook – Sequences and Series",
            "url": "https://ncert.nic.in/textbook/pdf/kemh108.pdf",
            "size": "1.6 MB"
          },
          {
            "id": "kemh1dd",
            "title": "Full NCERT book – Mathematics (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/kemh1dd.zip",
            "size": "34.5 MB"
          }
        ]
      },
      {
        "id": "kemh109",
        "number": 9,
        "title": "Straight Lines",
        "description": "NCERT Mathematics – Chapter 9",
        "book": "Mathematics",
        "topics": [
          "Slope of a Line",
          "Various Forms of the Equation of a Line",
          "Distance of a Point From a Line"
        ],
        "videos": [
          {
            "id": "N71_TmYV9qo",
            "title": "Straight Lines Class 11 One Shot 🔥 | All Concepts + NCERT | Class 11 Maths Chapter 9",
            "url": "https://www.youtube.com/watch?v=N71_TmYV9qo",
            "thumbnail": "https://i.ytimg.com/vi/N71_TmYV9qo/hqdefault.jpg",
            "duration": "",
            "channel": "PW Class 11 Science"
          }
        ],
        "pdfs": [
          {
            "id": "kemh109",
            "title": "NCERT Textbook – Straight Lines",
            "url": "https://ncert.nic.in/textbook/pdf/kemh109.pdf",
            "size": "2.4 MB"
          },
          {
            "id": "kemh1dd",
            "title": "Full NCERT book – Mathematics (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/kemh1dd.zip",
            "size": "34.5 MB"
          }
        ]
      },
      {
        "id": "kemh110",
        "number": 10,
        "title": "Conic Sections",
        "description": "NCERT Mathematics – Chapter 10",
        "book": "Mathematics",
        "topics": [
          "Sections of a Cone",
          "Circle",
          "Parabola",
          "Ellipse",
          "Hyperbola"
        ],
        "videos": [
          {
            "id": "xZvZWBlzJww",
            "title": "Conic Sections Class 11 One Shot 🔥 | All Concepts + NCERT | Class 11 Maths Chapter 11",
            "url": "https://www.youtube.com/watch?v=xZvZWBlzJww",
            "thumbnail": "https://i.ytimg.com/vi/xZvZWBlzJww/hqdefault.jpg",
            "duration": "",
            "channel": "PW Class 11 Science"
          }
        ],
        "pdfs": [
          {
            "id": "kemh110",
            "title": "NCERT Textbook – Conic Sections",
            "url": "https://ncert.nic.in/textbook/pdf/kemh110.pdf",
            "size": "2.9 MB"
          },
          {
            "id": "kemh1dd",
            "title": "Full NCERT book – Mathematics (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/kemh1dd.zip",
            "size": "34.5 MB"
          }
        ]
      },
      {
        "id": "kemh111",
        "number": 11,
        "title": "Introduction to Three Dimensional Geometry",
        "description": "NCERT Mathematics – Chapter 11",
        "book": "Mathematics",
        "topics": [
          "Coordinates of a Point in Space",
          "Distance between Two Points"
        ],
        "videos": [
          {
            "id": "VboeHxweZ5c",
            "title": "Introduction To 3D Geometry Class 11 One Shot 🔥 | All Concepts + NCERT | Class 11 Maths Chapter 12",
            "url": "https://www.youtube.com/watch?v=VboeHxweZ5c",
            "thumbnail": "https://i.ytimg.com/vi/VboeHxweZ5c/hqdefault.jpg",
            "duration": "",
            "channel": "PW Class 11 Science"
          }
        ],
        "pdfs": [
          {
            "id": "kemh111",
            "title": "NCERT Textbook – Introduction to Three Dimensional Geometry",
            "url": "https://ncert.nic.in/textbook/pdf/kemh111.pdf",
            "size": "1.2 MB"
          },
          {
            "id": "kemh1dd",
            "title": "Full NCERT book – Mathematics (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/kemh1dd.zip",
            "size": "34.5 MB"
          }
        ]
      },
      {
        "id": "kemh112",
        "number": 12,
        "title": "Limits and Derivatives",
        "description": "NCERT Mathematics – Chapter 12",
        "book": "Mathematics",
        "topics": [
          "Intuitive Idea of Derivatives",
          "Limits",
          "Limits of Trigonometric Functions",
          "Derivatives"
        ],
        "videos": [
          {
            "id": "hP5NPUt-UWo",
            "title": "Limits And Derivatives Class 11 One Shot 🔥 | All Concepts + NCERT | Class 11 Maths Chapter 13",
            "url": "https://www.youtube.com/watch?v=hP5NPUt-UWo",
            "thumbnail": "https://i.ytimg.com/vi/hP5NPUt-UWo/hqdefault.jpg",
            "duration": "",
            "channel": "PW Class 11 Science"
          }
        ],
        "pdfs": [
          {
            "id": "kemh112",
            "title": "NCERT Textbook – Limits and Derivatives",
            "url": "https://ncert.nic.in/textbook/pdf/kemh112.pdf",
            "size": "3.3 MB"
          },
          {
            "id": "kemh1dd",
            "title": "Full NCERT book – Mathematics (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/kemh1dd.zip",
            "size": "34.5 MB"
          }
        ]
      },
      {
        "id": "kemh113",
        "number": 13,
        "title": "Statistics",
        "description": "NCERT Mathematics – Chapter 13",
        "book": "Mathematics",
        "topics": [
          "Measures of Dispersion",
          "Range",
          "Mean Deviation",
          "Variance and Standard Deviation"
        ],
        "videos": [
          {
            "id": "0d75pULvsSE",
            "title": "Statistics Class 11 One Shot 🔥 | All Concepts + NCERT | Class 11 Maths Chapter 13",
            "url": "https://www.youtube.com/watch?v=0d75pULvsSE",
            "thumbnail": "https://i.ytimg.com/vi/0d75pULvsSE/hqdefault.jpg",
            "duration": "",
            "channel": "PW Class 11 Science"
          }
        ],
        "pdfs": [
          {
            "id": "kemh113",
            "title": "NCERT Textbook – Statistics",
            "url": "https://ncert.nic.in/textbook/pdf/kemh113.pdf",
            "size": "2.7 MB"
          },
          {
            "id": "kemh1dd",
            "title": "Full NCERT book – Mathematics (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/kemh1dd.zip",
            "size": "34.5 MB"
          }
        ]
      },
      {
        "id": "kemh114",
        "number": 14,
        "title": "Probability",
        "description": "NCERT Mathematics – Chapter 14",
        "book": "Mathematics",
        "topics": [
          "Event",
          "Axiomatic Approach to Probability"
        ],
        "videos": [
          {
            "id": "8SYrdTmPp9E",
            "title": "Probability Class 11 One Shot 🔥 | All Concepts + NCERT | Class 11 Maths Chapter 14",
            "url": "https://www.youtube.com/watch?v=8SYrdTmPp9E",
            "thumbnail": "https://i.ytimg.com/vi/8SYrdTmPp9E/hqdefault.jpg",
            "duration": "",
            "channel": "PW Class 11 Science"
          }
        ],
        "pdfs": [
          {
            "id": "kemh114",
            "title": "NCERT Textbook – Probability",
            "url": "https://ncert.nic.in/textbook/pdf/kemh114.pdf",
            "size": "2.2 MB"
          },
          {
            "id": "kemh1dd",
            "title": "Full NCERT book – Mathematics (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/kemh1dd.zip",
            "size": "34.5 MB"
          }
        ]
      }
    ],
    "12": [
      {
        "id": "lemh101",
        "number": 1,
        "title": "Relations and Functions",
        "description": "NCERT Mathematics Part I – Chapter 1",
        "book": "Mathematics Part I",
        "topics": [
          "Types of Relations",
          "Types of Functions",
          "Composition of Functions and Invertible Function"
        ],
        "videos": [
          {
            "id": "CI8ULSzZ6cQ",
            "title": "Relations & Functions Class 12 Full Chapter | Class 12 Maths Chapter 1 | Vijay Sir @VedantuMath",
            "url": "https://www.youtube.com/watch?v=CI8ULSzZ6cQ",
            "thumbnail": "https://i.ytimg.com/vi/CI8ULSzZ6cQ/hqdefault.jpg",
            "duration": "",
            "channel": "Vedantu JEE Made Ejee"
          }
        ],
        "pdfs": [
          {
            "id": "lemh101",
            "title": "NCERT Textbook – Relations and Functions",
            "url": "https://ncert.nic.in/textbook/pdf/lemh101.pdf",
            "size": "1.3 MB"
          },
          {
            "id": "lemh1dd",
            "title": "Full NCERT book – Mathematics Part I (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/lemh1dd.zip",
            "size": "17.1 MB"
          }
        ]
      },
      {
        "id": "lemh102",
        "number": 2,
        "title": "Inverse Trigonometric Functions",
        "description": "NCERT Mathematics Part I – Chapter 2",
        "book": "Mathematics Part I",
        "topics": [
          "Basic Concepts",
          "Properties of Inverse Trigonometric Functions"
        ],
        "videos": [
          {
            "id": "h70h1lF-ws8",
            "title": "Inverse Trigonometric Functions Class 12 Full Chapter | Class 12 Maths Ch 2 | Vijay Sir@VedantuMath",
            "url": "https://www.youtube.com/watch?v=h70h1lF-ws8",
            "thumbnail": "https://i.ytimg.com/vi/h70h1lF-ws8/hqdefault.jpg",
            "duration": "",
            "channel": "Vedantu JEE Made Ejee"
          }
        ],
        "pdfs": [
          {
            "id": "lemh102",
            "title": "NCERT Textbook – Inverse Trigonometric Functions",
            "url": "https://ncert.nic.in/textbook/pdf/lemh102.pdf",
            "size": "1.4 MB"
          },
          {
            "id": "lemh1dd",
            "title": "Full NCERT book – Mathematics Part I (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/lemh1dd.zip",
            "size": "17.1 MB"
          }
        ]
      },
      {
        "id": "lemh103",
        "number": 3,
        "title": "Matrices",
        "description": "NCERT Mathematics Part I – Chapter 3",
        "book": "Mathematics Part I",
        "topics": [
          "Matrix",
          "Types of Matrices",
          "Operations on Matrices",
          "Transpose of a Matrix",
          "Symmetric and Skew Symmetric Matrices"
        ],
        "videos": [
          {
            "id": "v5W1KyR8PyA",
            "title": "Matrices Class 12 Full Chapter | Matrices One Shot| Class 12 Maths Chapter 3| Vijay Sir@VedantuMath",
            "url": "https://www.youtube.com/watch?v=v5W1KyR8PyA",
            "thumbnail": "https://i.ytimg.com/vi/v5W1KyR8PyA/hqdefault.jpg",
            "duration": "",
            "channel": "Vedantu JEE Made Ejee"
          }
        ],
        "pdfs": [
          {
            "id": "lemh103",
            "title": "NCERT Textbook – Matrices",
            "url": "https://ncert.nic.in/textbook/pdf/lemh103.pdf",
            "size": "3.3 MB"
          },
          {
            "id": "lemh1dd",
            "title": "Full NCERT book – Mathematics Part I (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/lemh1dd.zip",
            "size": "17.1 MB"
          }
        ]
      },
      {
        "id": "lemh104",
        "number": 4,
        "title": "Determinants",
        "description": "NCERT Mathematics Part I – Chapter 4",
        "book": "Mathematics Part I",
        "topics": [
          "Determinant",
          "Area of a Triangle",
          "Minors and Cofactors",
          "Adjoint and Inverse of a Matrix",
          "Applications of Determinants and Matrices"
        ],
        "videos": [
          {
            "id": "r9BR-lA8BLI",
            "title": "Determinants Class 12 Full Chapter | Determinants One Shot | Class 12 Maths Chapter 4 | Vijay Sir",
            "url": "https://www.youtube.com/watch?v=r9BR-lA8BLI",
            "thumbnail": "https://i.ytimg.com/vi/r9BR-lA8BLI/hqdefault.jpg",
            "duration": "",
            "channel": "Vedantu JEE Made Ejee"
          }
        ],
        "pdfs": [
          {
            "id": "lemh104",
            "title": "NCERT Textbook – Determinants",
            "url": "https://ncert.nic.in/textbook/pdf/lemh104.pdf",
            "size": "2.0 MB"
          },
          {
            "id": "lemh1dd",
            "title": "Full NCERT book – Mathematics Part I (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/lemh1dd.zip",
            "size": "17.1 MB"
          }
        ]
      },
      {
        "id": "lemh105",
        "number": 5,
        "title": "Continuity and Differentiability",
        "description": "NCERT Mathematics Part I – Chapter 5",
        "book": "Mathematics Part I",
        "topics": [
          "Continuity",
          "Differentiability",
          "Exponential and Logarithmic Functions",
          "Logarithmic Differentiation",
          "Derivatives of Functions in Parametric Forms"
        ],
        "videos": [
          {
            "id": "a7xm2n3wgow",
            "title": "Continuity & Differentiability Class 12 Full Chapter | Class 12 Maths Chapter 5| CBSE2024 |Vijay Sir",
            "url": "https://www.youtube.com/watch?v=a7xm2n3wgow",
            "thumbnail": "https://i.ytimg.com/vi/a7xm2n3wgow/hqdefault.jpg",
            "duration": "",
            "channel": "Vedantu JEE Made Ejee"
          }
        ],
        "pdfs": [
          {
            "id": "lemh105",
            "title": "NCERT Textbook – Continuity and Differentiability",
            "url": "https://ncert.nic.in/textbook/pdf/lemh105.pdf",
            "size": "3.1 MB"
          },
          {
            "id": "lemh1dd",
            "title": "Full NCERT book – Mathematics Part I (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/lemh1dd.zip",
            "size": "17.1 MB"
          }
        ]
      },
      {
        "id": "lemh106",
        "number": 6,
        "title": "Application of Derivatives",
        "description": "NCERT Mathematics Part I – Chapter 6",
        "book": "Mathematics Part I",
        "topics": [
          "Rate of Change of Quantities",
          "Increasing and Decreasing Functions",
          "Maxima and Minima"
        ],
        "videos": [
          {
            "id": "S8wT8u_WD7w",
            "title": "Applications of Derivatives Class 12 Full Chapter | Class 12 Maths Chapter 6 | CBSE 2024 | Vijay Sir",
            "url": "https://www.youtube.com/watch?v=S8wT8u_WD7w",
            "thumbnail": "https://i.ytimg.com/vi/S8wT8u_WD7w/hqdefault.jpg",
            "duration": "",
            "channel": "Vedantu JEE Made Ejee"
          }
        ],
        "pdfs": [
          {
            "id": "lemh106",
            "title": "NCERT Textbook – Application of Derivatives",
            "url": "https://ncert.nic.in/textbook/pdf/lemh106.pdf",
            "size": "3.1 MB"
          },
          {
            "id": "lemh1dd",
            "title": "Full NCERT book – Mathematics Part I (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/lemh1dd.zip",
            "size": "17.1 MB"
          }
        ]
      },
      {
        "id": "lemh201",
        "number": 7,
        "title": "Integrals",
        "description": "NCERT Mathematics Part II – Chapter 7",
        "book": "Mathematics Part II",
        "topics": [],
        "videos": [
          {
            "id": "ZokyAf4ZChM",
            "title": "Integrals Class 12 Full Chapter | Class 12 Maths Chapter 7 | CBSE 2024 | Vijay Sir @VedantuMath",
            "url": "https://www.youtube.com/watch?v=ZokyAf4ZChM",
            "thumbnail": "https://i.ytimg.com/vi/ZokyAf4ZChM/hqdefault.jpg",
            "duration": "",
            "channel": "Vedantu JEE Made Ejee"
          }
        ],
        "pdfs": [
          {
            "id": "lemh201",
            "title": "NCERT Textbook – Integrals",
            "url": "https://ncert.nic.in/textbook/pdf/lemh201.pdf",
            "size": "5.4 MB"
          },
          {
            "id": "lemh2dd",
            "title": "Full NCERT book – Mathematics Part II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/lemh2dd.zip",
            "size": "22.7 MB"
          }
        ]
      },
      {
        "id": "lemh202",
        "number": 8,
        "title": "Application of Integrals",
        "description": "NCERT Mathematics Part II – Chapter 8",
        "book": "Mathematics Part II",
        "topics": [],
        "videos": [
          {
            "id": "Y_CU8fDxnnM",
            "title": "Applications of Integrals Class 12 Full Chapter | Class 12 Maths Chapter 8 | Vijay Sir @VedantuMath",
            "url": "https://www.youtube.com/watch?v=Y_CU8fDxnnM",
            "thumbnail": "https://i.ytimg.com/vi/Y_CU8fDxnnM/hqdefault.jpg",
            "duration": "",
            "channel": "Vedantu JEE Made Ejee"
          }
        ],
        "pdfs": [
          {
            "id": "lemh202",
            "title": "NCERT Textbook – Application of Integrals",
            "url": "https://ncert.nic.in/textbook/pdf/lemh202.pdf",
            "size": "1.3 MB"
          },
          {
            "id": "lemh2dd",
            "title": "Full NCERT book – Mathematics Part II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/lemh2dd.zip",
            "size": "22.7 MB"
          }
        ]
      },
      {
        "id": "lemh203",
        "number": 9,
        "title": "Differential Equations",
        "description": "NCERT Mathematics Part II – Chapter 9",
        "book": "Mathematics Part II",
        "topics": [],
        "videos": [
          {
            "id": "PudePCepubA",
            "title": "Differential Equations Class 12 Full Chapter | Class 12 Maths Chapter 9 | Vijay Sir  @VedantuMath",
            "url": "https://www.youtube.com/watch?v=PudePCepubA",
            "thumbnail": "https://i.ytimg.com/vi/PudePCepubA/hqdefault.jpg",
            "duration": "",
            "channel": "Vedantu JEE Made Ejee"
          }
        ],
        "pdfs": [
          {
            "id": "lemh203",
            "title": "NCERT Textbook – Differential Equations",
            "url": "https://ncert.nic.in/textbook/pdf/lemh203.pdf",
            "size": "3.2 MB"
          },
          {
            "id": "lemh2dd",
            "title": "Full NCERT book – Mathematics Part II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/lemh2dd.zip",
            "size": "22.7 MB"
          }
        ]
      },
      {
        "id": "lemh204",
        "number": 10,
        "title": "Vector Algebra",
        "description": "NCERT Mathematics Part II – Chapter 10",
        "book": "Mathematics Part II",
        "topics": [],
        "videos": [
          {
            "id": "U_qguxKcSO4",
            "title": "Vector Algebra Class 12 Full Chapter | Class 12 Maths Chapter 10 | CBSE 2024| Vijay Sir @VedantuMath",
            "url": "https://www.youtube.com/watch?v=U_qguxKcSO4",
            "thumbnail": "https://i.ytimg.com/vi/U_qguxKcSO4/hqdefault.jpg",
            "duration": "",
            "channel": "Vedantu JEE Made Ejee"
          }
        ],
        "pdfs": [
          {
            "id": "lemh204",
            "title": "NCERT Textbook – Vector Algebra",
            "url": "https://ncert.nic.in/textbook/pdf/lemh204.pdf",
            "size": "4.8 MB"
          },
          {
            "id": "lemh2dd",
            "title": "Full NCERT book – Mathematics Part II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/lemh2dd.zip",
            "size": "22.7 MB"
          }
        ]
      },
      {
        "id": "lemh205",
        "number": 11,
        "title": "Three Dimensional Geometry",
        "description": "NCERT Mathematics Part II – Chapter 11",
        "book": "Mathematics Part II",
        "topics": [],
        "videos": [
          {
            "id": "O0f_dfOl4S4",
            "title": "3D Geometry Class 12 One Shot 🔥 | NCERT Revision | Maths Chapter 11 | VIJETA 2026",
            "url": "https://www.youtube.com/watch?v=O0f_dfOl4S4",
            "thumbnail": "https://i.ytimg.com/vi/O0f_dfOl4S4/hqdefault.jpg",
            "duration": "",
            "channel": "NCERT Wallah"
          }
        ],
        "pdfs": [
          {
            "id": "lemh205",
            "title": "NCERT Textbook – Three Dimensional Geometry",
            "url": "https://ncert.nic.in/textbook/pdf/lemh205.pdf",
            "size": "2.0 MB"
          },
          {
            "id": "lemh2dd",
            "title": "Full NCERT book – Mathematics Part II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/lemh2dd.zip",
            "size": "22.7 MB"
          }
        ]
      },
      {
        "id": "lemh206",
        "number": 12,
        "title": "Linear Programming",
        "description": "NCERT Mathematics Part II – Chapter 12",
        "book": "Mathematics Part II",
        "topics": [],
        "videos": [
          {
            "id": "JSdn7jbHUMg",
            "title": "Linear Programming Class 12 One Shot 🔥 | LPP Complete NCERT + PYQs | CBSE 2027",
            "url": "https://www.youtube.com/watch?v=JSdn7jbHUMg",
            "thumbnail": "https://i.ytimg.com/vi/JSdn7jbHUMg/hqdefault.jpg",
            "duration": "",
            "channel": "cbseclass videos"
          }
        ],
        "pdfs": [
          {
            "id": "lemh206",
            "title": "NCERT Textbook – Linear Programming",
            "url": "https://ncert.nic.in/textbook/pdf/lemh206.pdf",
            "size": "1.5 MB"
          },
          {
            "id": "lemh2dd",
            "title": "Full NCERT book – Mathematics Part II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/lemh2dd.zip",
            "size": "22.7 MB"
          }
        ]
      },
      {
        "id": "lemh207",
        "number": 13,
        "title": "Probability",
        "description": "NCERT Mathematics Part II – Chapter 13",
        "book": "Mathematics Part II",
        "topics": [],
        "videos": [
          {
            "id": "5Exigie0tS0",
            "title": "Probability One Shot | Class 12 Maths Chapter 13 | Full NCERT + PYQs | 2025-26",
            "url": "https://www.youtube.com/watch?v=5Exigie0tS0",
            "thumbnail": "https://i.ytimg.com/vi/5Exigie0tS0/hqdefault.jpg",
            "duration": "",
            "channel": "cbseclass videos"
          }
        ],
        "pdfs": [
          {
            "id": "lemh207",
            "title": "NCERT Textbook – Probability",
            "url": "https://ncert.nic.in/textbook/pdf/lemh207.pdf",
            "size": "2.8 MB"
          },
          {
            "id": "lemh2dd",
            "title": "Full NCERT book – Mathematics Part II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/lemh2dd.zip",
            "size": "22.7 MB"
          }
        ]
      }
    ]
  },
  "science": {
    "10": [
      {
        "id": "jesc101",
        "number": 1,
        "title": "Chemical Reactions and Equations",
        "description": "NCERT Science – Chapter 1",
        "book": "Science",
        "topics": [],
        "videos": [
          {
            "id": "OqIsi_4IkO0",
            "title": "CBSE Class 10 Science - 1 | Chemical Reactions and Equations | Full Chapter | NCERT Animation",
            "url": "https://www.youtube.com/watch?v=OqIsi_4IkO0",
            "thumbnail": "https://i.ytimg.com/vi/OqIsi_4IkO0/hqdefault.jpg",
            "duration": "",
            "channel": "Shiksha House Official"
          }
        ],
        "pdfs": [
          {
            "id": "jesc101",
            "title": "NCERT Textbook – Chemical Reactions and Equations",
            "url": "https://ncert.nic.in/textbook/pdf/jesc101.pdf",
            "size": "4.0 MB"
          },
          {
            "id": "jesc1dd",
            "title": "Full NCERT book – Science (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jesc1dd.zip",
            "size": "67.8 MB"
          }
        ]
      },
      {
        "id": "jesc102",
        "number": 2,
        "title": "Acids, Bases and Salts",
        "description": "NCERT Science – Chapter 2",
        "book": "Science",
        "topics": [],
        "videos": [
          {
            "id": "TPphmsPe4sc",
            "title": "CBSE Class 10 Science - 2 | Acids Bases and Salts | Full Chapter | NCERT Animation",
            "url": "https://www.youtube.com/watch?v=TPphmsPe4sc",
            "thumbnail": "https://i.ytimg.com/vi/TPphmsPe4sc/hqdefault.jpg",
            "duration": "",
            "channel": "Shiksha House Official"
          }
        ],
        "pdfs": [
          {
            "id": "jesc102",
            "title": "NCERT Textbook – Acids, Bases and Salts",
            "url": "https://ncert.nic.in/textbook/pdf/jesc102.pdf",
            "size": "3.8 MB"
          },
          {
            "id": "jesc1dd",
            "title": "Full NCERT book – Science (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jesc1dd.zip",
            "size": "67.8 MB"
          }
        ]
      },
      {
        "id": "jesc103",
        "number": 3,
        "title": "Metals and Non-metals",
        "description": "NCERT Science – Chapter 3",
        "book": "Science",
        "topics": [],
        "videos": [
          {
            "id": "3VsmMtQCaUw",
            "title": "CBSE Class 10 Science - 3 | Metals and Non Metals | Full Chapter | NCERT Animation",
            "url": "https://www.youtube.com/watch?v=3VsmMtQCaUw",
            "thumbnail": "https://i.ytimg.com/vi/3VsmMtQCaUw/hqdefault.jpg",
            "duration": "",
            "channel": "Shiksha House Official"
          }
        ],
        "pdfs": [
          {
            "id": "jesc103",
            "title": "NCERT Textbook – Metals and Non-metals",
            "url": "https://ncert.nic.in/textbook/pdf/jesc103.pdf",
            "size": "2.8 MB"
          },
          {
            "id": "jesc1dd",
            "title": "Full NCERT book – Science (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jesc1dd.zip",
            "size": "67.8 MB"
          }
        ]
      },
      {
        "id": "jesc104",
        "number": 4,
        "title": "Carbon and its Compounds",
        "description": "NCERT Science – Chapter 4",
        "book": "Science",
        "topics": [],
        "videos": [
          {
            "id": "y0NDtAjW6hc",
            "title": "CBSE Class 10 Science - 4 | Carbon and its compounds | Full Chapter | NCERT Animation",
            "url": "https://www.youtube.com/watch?v=y0NDtAjW6hc",
            "thumbnail": "https://i.ytimg.com/vi/y0NDtAjW6hc/hqdefault.jpg",
            "duration": "",
            "channel": "Shiksha House Official"
          }
        ],
        "pdfs": [
          {
            "id": "jesc104",
            "title": "NCERT Textbook – Carbon and its Compounds",
            "url": "https://ncert.nic.in/textbook/pdf/jesc104.pdf",
            "size": "11.8 MB"
          },
          {
            "id": "jesc1dd",
            "title": "Full NCERT book – Science (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jesc1dd.zip",
            "size": "67.8 MB"
          }
        ]
      },
      {
        "id": "jesc105",
        "number": 5,
        "title": "Life Processes",
        "description": "NCERT Science – Chapter 5",
        "book": "Science",
        "topics": [],
        "videos": [
          {
            "id": "Q5rfzGmhVdQ",
            "title": "CBSE Class 10 Science   6 ¦ Life Processes ¦ Full Chapter ¦ NCERT Animation",
            "url": "https://www.youtube.com/watch?v=Q5rfzGmhVdQ",
            "thumbnail": "https://i.ytimg.com/vi/Q5rfzGmhVdQ/hqdefault.jpg",
            "duration": "",
            "channel": "Shiksha House Official"
          }
        ],
        "pdfs": [
          {
            "id": "jesc105",
            "title": "NCERT Textbook – Life Processes",
            "url": "https://ncert.nic.in/textbook/pdf/jesc105.pdf",
            "size": "8.6 MB"
          },
          {
            "id": "jesc1dd",
            "title": "Full NCERT book – Science (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jesc1dd.zip",
            "size": "67.8 MB"
          }
        ]
      },
      {
        "id": "jesc106",
        "number": 6,
        "title": "Control and Coordination",
        "description": "NCERT Science – Chapter 6",
        "book": "Science",
        "topics": [],
        "videos": [
          {
            "id": "irzfDYMUhRY",
            "title": "CBSE Class 10 Science - 7 | Control and Coordination | Full Chapter | NCERT Animation",
            "url": "https://www.youtube.com/watch?v=irzfDYMUhRY",
            "thumbnail": "https://i.ytimg.com/vi/irzfDYMUhRY/hqdefault.jpg",
            "duration": "",
            "channel": "Shiksha House Official"
          }
        ],
        "pdfs": [
          {
            "id": "jesc106",
            "title": "NCERT Textbook – Control and Coordination",
            "url": "https://ncert.nic.in/textbook/pdf/jesc106.pdf",
            "size": "2.3 MB"
          },
          {
            "id": "jesc1dd",
            "title": "Full NCERT book – Science (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jesc1dd.zip",
            "size": "67.8 MB"
          }
        ]
      },
      {
        "id": "jesc107",
        "number": 7,
        "title": "How do Organisms Reproduce?",
        "description": "NCERT Science – Chapter 7",
        "book": "Science",
        "topics": [],
        "videos": [
          {
            "id": "Ug2E5D1ym-Y",
            "title": "How do Organisms Reproduce? | Full Chapter in ONE SHOT | CBSE Class 10 Science | NCERT | 2025-26",
            "url": "https://www.youtube.com/watch?v=Ug2E5D1ym-Y",
            "thumbnail": "https://i.ytimg.com/vi/Ug2E5D1ym-Y/hqdefault.jpg",
            "duration": "",
            "channel": "PW Class 10 - UDAAN"
          }
        ],
        "pdfs": [
          {
            "id": "jesc107",
            "title": "NCERT Textbook – How do Organisms Reproduce?",
            "url": "https://ncert.nic.in/textbook/pdf/jesc107.pdf",
            "size": "3.9 MB"
          },
          {
            "id": "jesc1dd",
            "title": "Full NCERT book – Science (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jesc1dd.zip",
            "size": "67.8 MB"
          }
        ]
      },
      {
        "id": "jesc108",
        "number": 8,
        "title": "Heredity",
        "description": "NCERT Science – Chapter 8",
        "book": "Science",
        "topics": [],
        "videos": [
          {
            "id": "u0QrwrR7vcw",
            "title": "CBSE Class 10 Science - 9 | Heredity and Evolution | Full Chapter | NCERT Animation",
            "url": "https://www.youtube.com/watch?v=u0QrwrR7vcw",
            "thumbnail": "https://i.ytimg.com/vi/u0QrwrR7vcw/hqdefault.jpg",
            "duration": "",
            "channel": "Shiksha House Official"
          }
        ],
        "pdfs": [
          {
            "id": "jesc108",
            "title": "NCERT Textbook – Heredity",
            "url": "https://ncert.nic.in/textbook/pdf/jesc108.pdf",
            "size": "17.3 MB"
          },
          {
            "id": "jesc1dd",
            "title": "Full NCERT book – Science (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jesc1dd.zip",
            "size": "67.8 MB"
          }
        ]
      },
      {
        "id": "jesc109",
        "number": 9,
        "title": "Light – Reflection and Refraction",
        "description": "NCERT Science – Chapter 9",
        "book": "Science",
        "topics": [],
        "videos": [
          {
            "id": "EyYRPTAf9_c",
            "title": "LIGHT - Reflection & Refraction | Complete Chapter in ONE SHOT | Class 10 Science | Akshay Sir PW",
            "url": "https://www.youtube.com/watch?v=EyYRPTAf9_c",
            "thumbnail": "https://i.ytimg.com/vi/EyYRPTAf9_c/hqdefault.jpg",
            "duration": "",
            "channel": "PW Class 10 - UDAAN"
          }
        ],
        "pdfs": [
          {
            "id": "jesc109",
            "title": "NCERT Textbook – Light – Reflection and Refraction",
            "url": "https://ncert.nic.in/textbook/pdf/jesc109.pdf",
            "size": "2.6 MB"
          },
          {
            "id": "jesc1dd",
            "title": "Full NCERT book – Science (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jesc1dd.zip",
            "size": "67.8 MB"
          }
        ]
      },
      {
        "id": "jesc110",
        "number": 10,
        "title": "The Human Eye and the Colourful World",
        "description": "NCERT Science – Chapter 10",
        "book": "Science",
        "topics": [],
        "videos": [
          {
            "id": "j8JtL9yisT0",
            "title": "CBSE Class 10 Science - 11 | Human Eye and Colourful World | Full Chapter | NCERT Animation",
            "url": "https://www.youtube.com/watch?v=j8JtL9yisT0",
            "thumbnail": "https://i.ytimg.com/vi/j8JtL9yisT0/hqdefault.jpg",
            "duration": "",
            "channel": "Shiksha House Official"
          }
        ],
        "pdfs": [
          {
            "id": "jesc110",
            "title": "NCERT Textbook – The Human Eye and the Colourful World",
            "url": "https://ncert.nic.in/textbook/pdf/jesc110.pdf",
            "size": "1.6 MB"
          },
          {
            "id": "jesc1dd",
            "title": "Full NCERT book – Science (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jesc1dd.zip",
            "size": "67.8 MB"
          }
        ]
      },
      {
        "id": "jesc111",
        "number": 11,
        "title": "Electricity",
        "description": "NCERT Science – Chapter 11",
        "book": "Science",
        "topics": [],
        "videos": [
          {
            "id": "T8Mam6h_JY8",
            "title": "CBSE Class 10 Science - 12 | Electricity | Full Chapter | NCERT Animation",
            "url": "https://www.youtube.com/watch?v=T8Mam6h_JY8",
            "thumbnail": "https://i.ytimg.com/vi/T8Mam6h_JY8/hqdefault.jpg",
            "duration": "",
            "channel": "Shiksha House Official"
          }
        ],
        "pdfs": [
          {
            "id": "jesc111",
            "title": "NCERT Textbook – Electricity",
            "url": "https://ncert.nic.in/textbook/pdf/jesc111.pdf",
            "size": "2.5 MB"
          },
          {
            "id": "jesc1dd",
            "title": "Full NCERT book – Science (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jesc1dd.zip",
            "size": "67.8 MB"
          }
        ]
      },
      {
        "id": "jesc112",
        "number": 12,
        "title": "Magnetic Effects of Electric Current",
        "description": "NCERT Science – Chapter 12",
        "book": "Science",
        "topics": [],
        "videos": [
          {
            "id": "W7ZnVXHmELI",
            "title": "MAGNETIC EFFECTS OF ELECTRIC CURRENT in One Shot - Class 10th Board Exam",
            "url": "https://www.youtube.com/watch?v=W7ZnVXHmELI",
            "thumbnail": "https://i.ytimg.com/vi/W7ZnVXHmELI/hqdefault.jpg",
            "duration": "",
            "channel": "Physics Wallah Foundation"
          }
        ],
        "pdfs": [
          {
            "id": "jesc112",
            "title": "NCERT Textbook – Magnetic Effects of Electric Current",
            "url": "https://ncert.nic.in/textbook/pdf/jesc112.pdf",
            "size": "2.1 MB"
          },
          {
            "id": "jesc1dd",
            "title": "Full NCERT book – Science (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jesc1dd.zip",
            "size": "67.8 MB"
          }
        ]
      },
      {
        "id": "jesc113",
        "number": 13,
        "title": "Our Environment",
        "description": "NCERT Science – Chapter 13",
        "book": "Science",
        "topics": [],
        "videos": [
          {
            "id": "KB3a2tNdJ8A",
            "title": "CBSE Class 10 Science - 15 | Our Environment | Full Chapter | NCERT Animation",
            "url": "https://www.youtube.com/watch?v=KB3a2tNdJ8A",
            "thumbnail": "https://i.ytimg.com/vi/KB3a2tNdJ8A/hqdefault.jpg",
            "duration": "",
            "channel": "Shiksha House Official"
          }
        ],
        "pdfs": [
          {
            "id": "jesc113",
            "title": "NCERT Textbook – Our Environment",
            "url": "https://ncert.nic.in/textbook/pdf/jesc113.pdf",
            "size": "4.0 MB"
          },
          {
            "id": "jesc1dd",
            "title": "Full NCERT book – Science (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jesc1dd.zip",
            "size": "67.8 MB"
          }
        ]
      }
    ]
  },
  "english": {
    "10": [
      {
        "id": "jeff101",
        "number": 1,
        "title": "A Letter to God",
        "description": "NCERT First Flight",
        "book": "First Flight",
        "topics": [],
        "videos": [
          {
            "id": "tUw2a2a0jT8",
            "title": "A Letter to  God Class 10 in Hindi | A Letter to God Explanation in Hindi Class 10 | Session 2022-23",
            "url": "https://www.youtube.com/watch?v=tUw2a2a0jT8",
            "thumbnail": "https://i.ytimg.com/vi/tUw2a2a0jT8/hqdefault.jpg",
            "duration": "",
            "channel": "Shakti Sir Classes"
          }
        ],
        "pdfs": [
          {
            "id": "jeff101",
            "title": "NCERT Textbook – A Letter to God",
            "url": "https://ncert.nic.in/textbook/pdf/jeff101.pdf",
            "size": "2.0 MB"
          },
          {
            "id": "jeff1dd",
            "title": "Full NCERT book – First Flight (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jeff1dd.zip",
            "size": "17.9 MB"
          }
        ]
      },
      {
        "id": "jeff102",
        "number": 2,
        "title": "Nelson Mandela : Long Walk to Freedom",
        "description": "NCERT First Flight",
        "book": "First Flight",
        "topics": [],
        "videos": [
          {
            "id": "uHrI6Vn85VA",
            "title": "Nelson Mandela Long Walk to Freedom | Class 10 English Literature Chapter 2 2022-23 | Part 1",
            "url": "https://www.youtube.com/watch?v=uHrI6Vn85VA",
            "thumbnail": "https://i.ytimg.com/vi/uHrI6Vn85VA/hqdefault.jpg",
            "duration": "",
            "channel": "Shakti Sir Classes"
          }
        ],
        "pdfs": [
          {
            "id": "jeff102",
            "title": "NCERT Textbook – Nelson Mandela : Long Walk to Freedom",
            "url": "https://ncert.nic.in/textbook/pdf/jeff102.pdf",
            "size": "2.1 MB"
          },
          {
            "id": "jeff1dd",
            "title": "Full NCERT book – First Flight (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jeff1dd.zip",
            "size": "17.9 MB"
          }
        ]
      },
      {
        "id": "jeff103",
        "number": 3,
        "title": "Two Stories about Flying",
        "description": "NCERT First Flight",
        "book": "First Flight",
        "topics": [],
        "videos": [
          {
            "id": "mOvPmPE20qg",
            "title": "Two Stories About Flying Class 10 | Black Aeroplane Class 10 | Black Aeroplane Class 10 in Hindi",
            "url": "https://www.youtube.com/watch?v=mOvPmPE20qg",
            "thumbnail": "https://i.ytimg.com/vi/mOvPmPE20qg/hqdefault.jpg",
            "duration": "",
            "channel": "Shakti Sir Classes"
          }
        ],
        "pdfs": [
          {
            "id": "jeff103",
            "title": "NCERT Textbook – Two Stories about Flying",
            "url": "https://ncert.nic.in/textbook/pdf/jeff103.pdf",
            "size": "2.2 MB"
          },
          {
            "id": "jeff1dd",
            "title": "Full NCERT book – First Flight (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jeff1dd.zip",
            "size": "17.9 MB"
          }
        ]
      },
      {
        "id": "jeff104",
        "number": 4,
        "title": "From the Diary of Anne Frank",
        "description": "NCERT First Flight",
        "book": "First Flight",
        "topics": [],
        "videos": [
          {
            "id": "QuY-3TTT-yk",
            "title": "From the Diary of Anne Frank | Class 10 English Literature Chapter 4 (2022-23) Part 1",
            "url": "https://www.youtube.com/watch?v=QuY-3TTT-yk",
            "thumbnail": "https://i.ytimg.com/vi/QuY-3TTT-yk/hqdefault.jpg",
            "duration": "",
            "channel": "Shakti Sir Classes"
          }
        ],
        "pdfs": [
          {
            "id": "jeff104",
            "title": "NCERT Textbook – From the Diary of Anne Frank",
            "url": "https://ncert.nic.in/textbook/pdf/jeff104.pdf",
            "size": "1.9 MB"
          },
          {
            "id": "jeff1dd",
            "title": "Full NCERT book – First Flight (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jeff1dd.zip",
            "size": "17.9 MB"
          }
        ]
      },
      {
        "id": "jeff105",
        "number": 5,
        "title": "Glimpses of India",
        "description": "NCERT First Flight",
        "book": "First Flight",
        "topics": [],
        "videos": [
          {
            "id": "0jP4MGIdToI",
            "title": "A Baker from Goa Class 10 | Glimpses Of India Class 10 (हिन्दी में) Explained - First Flight Book",
            "url": "https://www.youtube.com/watch?v=0jP4MGIdToI",
            "thumbnail": "https://i.ytimg.com/vi/0jP4MGIdToI/hqdefault.jpg",
            "duration": "",
            "channel": "Shakti Sir Classes"
          }
        ],
        "pdfs": [
          {
            "id": "jeff105",
            "title": "NCERT Textbook – Glimpses of India",
            "url": "https://ncert.nic.in/textbook/pdf/jeff105.pdf",
            "size": "2.0 MB"
          },
          {
            "id": "jeff1dd",
            "title": "Full NCERT book – First Flight (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jeff1dd.zip",
            "size": "17.9 MB"
          }
        ]
      },
      {
        "id": "jeff106",
        "number": 6,
        "title": "Mijbil the Otter",
        "description": "NCERT First Flight",
        "book": "First Flight",
        "topics": [],
        "videos": [
          {
            "id": "arioYYTzMnE",
            "title": "\"Mijbil the otter\" Class 10 English First Flight Chapter 8 Explanation, word meanings",
            "url": "https://www.youtube.com/watch?v=arioYYTzMnE",
            "thumbnail": "https://i.ytimg.com/vi/arioYYTzMnE/hqdefault.jpg",
            "duration": "",
            "channel": "English Academy"
          }
        ],
        "pdfs": [
          {
            "id": "jeff106",
            "title": "NCERT Textbook – Mijbil the Otter",
            "url": "https://ncert.nic.in/textbook/pdf/jeff106.pdf",
            "size": "1.9 MB"
          },
          {
            "id": "jeff1dd",
            "title": "Full NCERT book – First Flight (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jeff1dd.zip",
            "size": "17.9 MB"
          }
        ]
      },
      {
        "id": "jeff107",
        "number": 7,
        "title": "Madam Rides the Bus",
        "description": "NCERT First Flight",
        "book": "First Flight",
        "topics": [],
        "videos": [
          {
            "id": "kFIKe54H5dc",
            "title": "Madam rides the bus Class 10 Summary, Explanation of English Chapter 9 from First Flight Book",
            "url": "https://www.youtube.com/watch?v=kFIKe54H5dc",
            "thumbnail": "https://i.ytimg.com/vi/kFIKe54H5dc/hqdefault.jpg",
            "duration": "",
            "channel": "English Academy"
          }
        ],
        "pdfs": [
          {
            "id": "jeff107",
            "title": "NCERT Textbook – Madam Rides the Bus",
            "url": "https://ncert.nic.in/textbook/pdf/jeff107.pdf",
            "size": "2.3 MB"
          },
          {
            "id": "jeff1dd",
            "title": "Full NCERT book – First Flight (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jeff1dd.zip",
            "size": "17.9 MB"
          }
        ]
      },
      {
        "id": "jeff108",
        "number": 8,
        "title": "The Sermon at Benares",
        "description": "NCERT First Flight",
        "book": "First Flight",
        "topics": [],
        "videos": [
          {
            "id": "zSbxpBqSBz8",
            "title": "The Sermon at Benares Class 10 in Hindi Summary, Explanation of English First Flight Book Chapter 10",
            "url": "https://www.youtube.com/watch?v=zSbxpBqSBz8",
            "thumbnail": "https://i.ytimg.com/vi/zSbxpBqSBz8/hqdefault.jpg",
            "duration": "",
            "channel": "English Academy"
          }
        ],
        "pdfs": [
          {
            "id": "jeff108",
            "title": "NCERT Textbook – The Sermon at Benares",
            "url": "https://ncert.nic.in/textbook/pdf/jeff108.pdf",
            "size": "1.5 MB"
          },
          {
            "id": "jeff1dd",
            "title": "Full NCERT book – First Flight (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jeff1dd.zip",
            "size": "17.9 MB"
          }
        ]
      },
      {
        "id": "jeff109",
        "number": 9,
        "title": "The Proposal",
        "description": "NCERT First Flight",
        "book": "First Flight",
        "topics": [],
        "videos": [
          {
            "id": "OlNGK-a1VCk",
            "title": "The Proposal Class 10  English Part 1 Summary, Explanation | Chapter 11 First flight Book",
            "url": "https://www.youtube.com/watch?v=OlNGK-a1VCk",
            "thumbnail": "https://i.ytimg.com/vi/OlNGK-a1VCk/hqdefault.jpg",
            "duration": "",
            "channel": "English Academy"
          }
        ],
        "pdfs": [
          {
            "id": "jeff109",
            "title": "NCERT Textbook – The Proposal",
            "url": "https://ncert.nic.in/textbook/pdf/jeff109.pdf",
            "size": "2.3 MB"
          },
          {
            "id": "jeff1dd",
            "title": "Full NCERT book – First Flight (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jeff1dd.zip",
            "size": "17.9 MB"
          }
        ]
      },
      {
        "id": "jefp101",
        "number": 10,
        "title": "A Triumph of Surgery",
        "description": "NCERT Footprints without Feet",
        "book": "Footprints without Feet",
        "topics": [],
        "videos": [
          {
            "id": "sTx_VAC3yu4",
            "title": "A Triumph Of Surgery Class 10 | A Triumph Of Surgery Class 10 in Hindi |  Full Explanation | Part 2",
            "url": "https://www.youtube.com/watch?v=sTx_VAC3yu4",
            "thumbnail": "https://i.ytimg.com/vi/sTx_VAC3yu4/hqdefault.jpg",
            "duration": "",
            "channel": "Shakti Sir Classes"
          }
        ],
        "pdfs": [
          {
            "id": "jefp101",
            "title": "NCERT Textbook – A Triumph of Surgery",
            "url": "https://ncert.nic.in/textbook/pdf/jefp101.pdf",
            "size": "2.5 MB"
          },
          {
            "id": "jefp1dd",
            "title": "Full NCERT book – Footprints without Feet (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jefp1dd.zip",
            "size": "24.0 MB"
          }
        ]
      },
      {
        "id": "jefp102",
        "number": 11,
        "title": "The Thief’s Story",
        "description": "NCERT Footprints without Feet",
        "book": "Footprints without Feet",
        "topics": [],
        "videos": [
          {
            "id": "1dOHs3MEhog",
            "title": "The Thief's Story Class 10 | The Thief's Story Class 10 in Hindi | Line by Line Explanation",
            "url": "https://www.youtube.com/watch?v=1dOHs3MEhog",
            "thumbnail": "https://i.ytimg.com/vi/1dOHs3MEhog/hqdefault.jpg",
            "duration": "",
            "channel": "Shakti Sir Classes"
          }
        ],
        "pdfs": [
          {
            "id": "jefp102",
            "title": "NCERT Textbook – The Thief’s Story",
            "url": "https://ncert.nic.in/textbook/pdf/jefp102.pdf",
            "size": "2.2 MB"
          },
          {
            "id": "jefp1dd",
            "title": "Full NCERT book – Footprints without Feet (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jefp1dd.zip",
            "size": "24.0 MB"
          }
        ]
      },
      {
        "id": "jefp103",
        "number": 12,
        "title": "The Midnight Visitor",
        "description": "NCERT Footprints without Feet",
        "book": "Footprints without Feet",
        "topics": [],
        "videos": [
          {
            "id": "epd699AzEo8",
            "title": "The midnight visitor | The midnight visitor class 10 explanation in hindi",
            "url": "https://www.youtube.com/watch?v=epd699AzEo8",
            "thumbnail": "https://i.ytimg.com/vi/epd699AzEo8/hqdefault.jpg",
            "duration": "",
            "channel": "Shakti Sir Classes"
          }
        ],
        "pdfs": [
          {
            "id": "jefp103",
            "title": "NCERT Textbook – The Midnight Visitor",
            "url": "https://ncert.nic.in/textbook/pdf/jefp103.pdf",
            "size": "2.4 MB"
          },
          {
            "id": "jefp1dd",
            "title": "Full NCERT book – Footprints without Feet (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jefp1dd.zip",
            "size": "24.0 MB"
          }
        ]
      },
      {
        "id": "jefp104",
        "number": 13,
        "title": "A Question of Trust",
        "description": "NCERT Footprints without Feet",
        "book": "Footprints without Feet",
        "topics": [],
        "videos": [
          {
            "id": "WpRbMWOPZW0",
            "title": "A Question Of Trust | A question of trust Class 10 in Hindi",
            "url": "https://www.youtube.com/watch?v=WpRbMWOPZW0",
            "thumbnail": "https://i.ytimg.com/vi/WpRbMWOPZW0/hqdefault.jpg",
            "duration": "",
            "channel": "Shakti Sir Classes"
          }
        ],
        "pdfs": [
          {
            "id": "jefp104",
            "title": "NCERT Textbook – A Question of Trust",
            "url": "https://ncert.nic.in/textbook/pdf/jefp104.pdf",
            "size": "2.2 MB"
          },
          {
            "id": "jefp1dd",
            "title": "Full NCERT book – Footprints without Feet (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jefp1dd.zip",
            "size": "24.0 MB"
          }
        ]
      },
      {
        "id": "jefp105",
        "number": 14,
        "title": "Footprints without Feet",
        "description": "NCERT Footprints without Feet",
        "book": "Footprints without Feet",
        "topics": [],
        "videos": [
          {
            "id": "uA2WrCQ8_dQ",
            "title": "The Hack Driver Class 10 Explanation in Hindi| English Chapter 8 Footprints without Feet Book",
            "url": "https://www.youtube.com/watch?v=uA2WrCQ8_dQ",
            "thumbnail": "https://i.ytimg.com/vi/uA2WrCQ8_dQ/hqdefault.jpg",
            "duration": "",
            "channel": "English Academy"
          }
        ],
        "pdfs": [
          {
            "id": "jefp105",
            "title": "NCERT Textbook – Footprints without Feet",
            "url": "https://ncert.nic.in/textbook/pdf/jefp105.pdf",
            "size": "2.2 MB"
          },
          {
            "id": "jefp1dd",
            "title": "Full NCERT book – Footprints without Feet (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jefp1dd.zip",
            "size": "24.0 MB"
          }
        ]
      },
      {
        "id": "jefp106",
        "number": 15,
        "title": "The Making of a Scientist",
        "description": "NCERT Footprints without Feet",
        "book": "Footprints without Feet",
        "topics": [],
        "videos": [
          {
            "id": "4-vPTbOSokQ",
            "title": "The Making of a Scientist Class 10 in Hindi | Summary, Explanation of English Chapter 6",
            "url": "https://www.youtube.com/watch?v=4-vPTbOSokQ",
            "thumbnail": "https://i.ytimg.com/vi/4-vPTbOSokQ/hqdefault.jpg",
            "duration": "",
            "channel": "English Academy"
          }
        ],
        "pdfs": [
          {
            "id": "jefp106",
            "title": "NCERT Textbook – The Making of a Scientist",
            "url": "https://ncert.nic.in/textbook/pdf/jefp106.pdf",
            "size": "2.3 MB"
          },
          {
            "id": "jefp1dd",
            "title": "Full NCERT book – Footprints without Feet (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jefp1dd.zip",
            "size": "24.0 MB"
          }
        ]
      },
      {
        "id": "jefp107",
        "number": 16,
        "title": "The Necklace",
        "description": "NCERT Footprints without Feet",
        "book": "Footprints without Feet",
        "topics": [],
        "videos": [
          {
            "id": "RaIUxPqMbeg",
            "title": "The Necklace Class 10 Summary, Explanation English Chapter 7 Footprints without Feet Book",
            "url": "https://www.youtube.com/watch?v=RaIUxPqMbeg",
            "thumbnail": "https://i.ytimg.com/vi/RaIUxPqMbeg/hqdefault.jpg",
            "duration": "",
            "channel": "English Academy"
          }
        ],
        "pdfs": [
          {
            "id": "jefp107",
            "title": "NCERT Textbook – The Necklace",
            "url": "https://ncert.nic.in/textbook/pdf/jefp107.pdf",
            "size": "2.6 MB"
          },
          {
            "id": "jefp1dd",
            "title": "Full NCERT book – Footprints without Feet (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jefp1dd.zip",
            "size": "24.0 MB"
          }
        ]
      },
      {
        "id": "jefp108",
        "number": 17,
        "title": "Bholi",
        "description": "NCERT Footprints without Feet",
        "book": "Footprints without Feet",
        "topics": [],
        "videos": [
          {
            "id": "JQ6uEoQCUjU",
            "title": "Bholi Class 10 Summary, Explanation of English Chapter 9 Footprints without Feet | Class 10 English",
            "url": "https://www.youtube.com/watch?v=JQ6uEoQCUjU",
            "thumbnail": "https://i.ytimg.com/vi/JQ6uEoQCUjU/hqdefault.jpg",
            "duration": "",
            "channel": "English Academy"
          }
        ],
        "pdfs": [
          {
            "id": "jefp108",
            "title": "NCERT Textbook – Bholi",
            "url": "https://ncert.nic.in/textbook/pdf/jefp108.pdf",
            "size": "2.7 MB"
          },
          {
            "id": "jefp1dd",
            "title": "Full NCERT book – Footprints without Feet (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jefp1dd.zip",
            "size": "24.0 MB"
          }
        ]
      },
      {
        "id": "jefp109",
        "number": 18,
        "title": "The Book That Saved the Earth",
        "description": "NCERT Footprints without Feet",
        "book": "Footprints without Feet",
        "topics": [],
        "videos": [
          {
            "id": "Kmp2NsCNoBM",
            "title": "The Book that Saved the Earth Class 10 in Hindi | The Book that Saved the Earth | Part 1",
            "url": "https://www.youtube.com/watch?v=Kmp2NsCNoBM",
            "thumbnail": "https://i.ytimg.com/vi/Kmp2NsCNoBM/hqdefault.jpg",
            "duration": "",
            "channel": "Shakti Sir Classes"
          }
        ],
        "pdfs": [
          {
            "id": "jefp109",
            "title": "NCERT Textbook – The Book That Saved the Earth",
            "url": "https://ncert.nic.in/textbook/pdf/jefp109.pdf",
            "size": "3.9 MB"
          },
          {
            "id": "jefp1dd",
            "title": "Full NCERT book – Footprints without Feet (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jefp1dd.zip",
            "size": "24.0 MB"
          }
        ]
      }
    ]
  },
  "hindi": {
    "10": [
      {
        "id": "jhks101",
        "number": 1,
        "title": "सूरदास – पद",
        "description": "NCERT क्षितिज भाग 2",
        "book": "क्षितिज भाग 2",
        "topics": [],
        "videos": [
          {
            "id": "vZPM1B7r2Ug",
            "title": "Surdas Ke Pad English Explanation | surdas ke pad line by line explanation | Surdas ke pad class 10",
            "url": "https://www.youtube.com/watch?v=vZPM1B7r2Ug",
            "thumbnail": "https://i.ytimg.com/vi/vZPM1B7r2Ug/hqdefault.jpg",
            "duration": "",
            "channel": "Zest2learn"
          }
        ],
        "pdfs": [
          {
            "id": "jhks101",
            "title": "NCERT Textbook – सूरदास – पद",
            "url": "https://ncert.nic.in/textbook/pdf/jhks101.pdf",
            "size": "1.0 MB"
          },
          {
            "id": "jhks1dd",
            "title": "Full NCERT book – क्षितिज भाग 2 (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jhks1dd.zip",
            "size": "10.7 MB"
          }
        ]
      },
      {
        "id": "jhks102",
        "number": 2,
        "title": "तुलसीदास – राम-लक्ष्मण-परशुराम संवाद",
        "description": "NCERT क्षितिज भाग 2",
        "book": "क्षितिज भाग 2",
        "topics": [],
        "videos": [
          {
            "id": "yHLtAczAMwk",
            "title": "Ram lakshman parshuram samvad English Explanation | Class 10 Ram Lakshman Parshuram English summary",
            "url": "https://www.youtube.com/watch?v=yHLtAczAMwk",
            "thumbnail": "https://i.ytimg.com/vi/yHLtAczAMwk/hqdefault.jpg",
            "duration": "",
            "channel": "Zest2learn"
          }
        ],
        "pdfs": [
          {
            "id": "jhks102",
            "title": "NCERT Textbook – तुलसीदास – राम-लक्ष्मण-परशुराम संवाद",
            "url": "https://ncert.nic.in/textbook/pdf/jhks102.pdf",
            "size": "0.7 MB"
          },
          {
            "id": "jhks1dd",
            "title": "Full NCERT book – क्षितिज भाग 2 (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jhks1dd.zip",
            "size": "10.7 MB"
          }
        ]
      },
      {
        "id": "jhks103",
        "number": 3,
        "title": "जयशंकर प्रसाद – आत्मकथ्य",
        "description": "NCERT क्षितिज भाग 2",
        "book": "क्षितिज भाग 2",
        "topics": [],
        "videos": [
          {
            "id": "b4ysDSApqeQ",
            "title": "Aatmkathya English explanation | Aatmkathya Full Chapter Class 10 Hindi Summary | atmakatha class 10",
            "url": "https://www.youtube.com/watch?v=b4ysDSApqeQ",
            "thumbnail": "https://i.ytimg.com/vi/b4ysDSApqeQ/hqdefault.jpg",
            "duration": "",
            "channel": "Zest2learn"
          }
        ],
        "pdfs": [
          {
            "id": "jhks103",
            "title": "NCERT Textbook – जयशंकर प्रसाद – आत्मकथ्य",
            "url": "https://ncert.nic.in/textbook/pdf/jhks103.pdf",
            "size": "0.4 MB"
          },
          {
            "id": "jhks1dd",
            "title": "Full NCERT book – क्षितिज भाग 2 (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jhks1dd.zip",
            "size": "10.7 MB"
          }
        ]
      },
      {
        "id": "jhks104",
        "number": 4,
        "title": "सूर्यकांत त्रिपाठी ‘निराला’ – उत्साह, अट नहीं रही है",
        "description": "NCERT क्षितिज भाग 2",
        "book": "क्षितिज भाग 2",
        "topics": [],
        "videos": [
          {
            "id": "c-nFABD9_Q0",
            "title": "utsah at nahi rahi hai class 10 |utsah at nahi rahi hai English Explanation|at nahi rahi hai summary",
            "url": "https://www.youtube.com/watch?v=c-nFABD9_Q0",
            "thumbnail": "https://i.ytimg.com/vi/c-nFABD9_Q0/hqdefault.jpg",
            "duration": "",
            "channel": "Zest2learn"
          }
        ],
        "pdfs": [
          {
            "id": "jhks104",
            "title": "NCERT Textbook – सूर्यकांत त्रिपाठी ‘निराला’ – उत्साह, अट नहीं रही है",
            "url": "https://ncert.nic.in/textbook/pdf/jhks104.pdf",
            "size": "0.7 MB"
          },
          {
            "id": "jhks1dd",
            "title": "Full NCERT book – क्षितिज भाग 2 (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jhks1dd.zip",
            "size": "10.7 MB"
          }
        ]
      },
      {
        "id": "jhks105",
        "number": 5,
        "title": "नागार्जुन – यह दंतुरित मुसकान, फ़सल",
        "description": "NCERT क्षितिज भाग 2",
        "book": "क्षितिज भाग 2",
        "topics": [],
        "videos": [
          {
            "id": "SBvKBEbzTaU",
            "title": "Yah Danturit Muskan Aur Fasal Summary| Dandhurit Muskan English Explanation|danturit muskan class 10",
            "url": "https://www.youtube.com/watch?v=SBvKBEbzTaU",
            "thumbnail": "https://i.ytimg.com/vi/SBvKBEbzTaU/hqdefault.jpg",
            "duration": "",
            "channel": "Zest2learn"
          }
        ],
        "pdfs": [
          {
            "id": "jhks105",
            "title": "NCERT Textbook – नागार्जुन – यह दंतुरित मुसकान, फ़सल",
            "url": "https://ncert.nic.in/textbook/pdf/jhks105.pdf",
            "size": "0.7 MB"
          },
          {
            "id": "jhks1dd",
            "title": "Full NCERT book – क्षितिज भाग 2 (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jhks1dd.zip",
            "size": "10.7 MB"
          }
        ]
      },
      {
        "id": "jhks106",
        "number": 6,
        "title": "मंगलेश डबराल – संगतकार",
        "description": "NCERT क्षितिज भाग 2",
        "book": "क्षितिज भाग 2",
        "topics": [],
        "videos": [
          {
            "id": "IJGiz_X4GgY",
            "title": "Sangatkar English explanation Class 10 | sangatkar class 10 explanation | sangatkar english summary",
            "url": "https://www.youtube.com/watch?v=IJGiz_X4GgY",
            "thumbnail": "https://i.ytimg.com/vi/IJGiz_X4GgY/hqdefault.jpg",
            "duration": "",
            "channel": "Zest2learn"
          }
        ],
        "pdfs": [
          {
            "id": "jhks106",
            "title": "NCERT Textbook – मंगलेश डबराल – संगतकार",
            "url": "https://ncert.nic.in/textbook/pdf/jhks106.pdf",
            "size": "1.0 MB"
          },
          {
            "id": "jhks1dd",
            "title": "Full NCERT book – क्षितिज भाग 2 (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jhks1dd.zip",
            "size": "10.7 MB"
          }
        ]
      },
      {
        "id": "jhks107",
        "number": 7,
        "title": "स्वयं प्रकाश – नेताजी का चश्मा",
        "description": "NCERT क्षितिज भाग 2",
        "book": "क्षितिज भाग 2",
        "topics": [],
        "videos": [
          {
            "id": "4t9bcmS0bJM",
            "title": "Netaji ka chashma class 10 | Netaji ka chashma english explanation|netaji ka chashma english summary",
            "url": "https://www.youtube.com/watch?v=4t9bcmS0bJM",
            "thumbnail": "https://i.ytimg.com/vi/4t9bcmS0bJM/hqdefault.jpg",
            "duration": "",
            "channel": "Zest2learn"
          }
        ],
        "pdfs": [
          {
            "id": "jhks107",
            "title": "NCERT Textbook – स्वयं प्रकाश – नेताजी का चश्मा",
            "url": "https://ncert.nic.in/textbook/pdf/jhks107.pdf",
            "size": "0.8 MB"
          },
          {
            "id": "jhks1dd",
            "title": "Full NCERT book – क्षितिज भाग 2 (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jhks1dd.zip",
            "size": "10.7 MB"
          }
        ]
      },
      {
        "id": "jhks108",
        "number": 8,
        "title": "रामवृक्ष बेनीपुरी – बालगोबिन भगत",
        "description": "NCERT क्षितिज भाग 2",
        "book": "क्षितिज भाग 2",
        "topics": [],
        "videos": [
          {
            "id": "pho0_Q7NdiM",
            "title": "Balgobin bhagat english explanation | Bhalgobin Bhagat english summary | balgobin bhagat class 10",
            "url": "https://www.youtube.com/watch?v=pho0_Q7NdiM",
            "thumbnail": "https://i.ytimg.com/vi/pho0_Q7NdiM/hqdefault.jpg",
            "duration": "",
            "channel": "Zest2learn"
          }
        ],
        "pdfs": [
          {
            "id": "jhks108",
            "title": "NCERT Textbook – रामवृक्ष बेनीपुरी – बालगोबिन भगत",
            "url": "https://ncert.nic.in/textbook/pdf/jhks108.pdf",
            "size": "0.8 MB"
          },
          {
            "id": "jhks1dd",
            "title": "Full NCERT book – क्षितिज भाग 2 (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jhks1dd.zip",
            "size": "10.7 MB"
          }
        ]
      },
      {
        "id": "jhks109",
        "number": 9,
        "title": "यशपाल – लखनवी अंदाज़",
        "description": "NCERT क्षितिज भाग 2",
        "book": "क्षितिज भाग 2",
        "topics": [],
        "videos": [
          {
            "id": "xtoHQBlr_8Q",
            "title": "LAKHNAVI ANDAAZ ' लखनवी अंदाज़. ' || FULL CHAPTER 12 || CBSE 10 HINDI",
            "url": "https://www.youtube.com/watch?v=xtoHQBlr_8Q",
            "thumbnail": "https://i.ytimg.com/vi/xtoHQBlr_8Q/hqdefault.jpg",
            "duration": "",
            "channel": "EduMantra- By Motion"
          }
        ],
        "pdfs": [
          {
            "id": "jhks109",
            "title": "NCERT Textbook – यशपाल – लखनवी अंदाज़",
            "url": "https://ncert.nic.in/textbook/pdf/jhks109.pdf",
            "size": "0.6 MB"
          },
          {
            "id": "jhks1dd",
            "title": "Full NCERT book – क्षितिज भाग 2 (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jhks1dd.zip",
            "size": "10.7 MB"
          }
        ]
      },
      {
        "id": "jhks110",
        "number": 10,
        "title": "मन्नू भंडारी – एक कहानी यह भी",
        "description": "NCERT क्षितिज भाग 2",
        "book": "क्षितिज भाग 2",
        "topics": [],
        "videos": [
          {
            "id": "cgtPkv1aEbI",
            "title": "Ek Kahani Yeh Bhi Detailed Explanation |Class10 Hindi (Course-A) Kshitij-2 Ch-10 CBSE Board  2025-26",
            "url": "https://www.youtube.com/watch?v=cgtPkv1aEbI",
            "thumbnail": "https://i.ytimg.com/vi/cgtPkv1aEbI/hqdefault.jpg",
            "duration": "",
            "channel": "Rupali Verma"
          }
        ],
        "pdfs": [
          {
            "id": "jhks110",
            "title": "NCERT Textbook – मन्नू भंडारी – एक कहानी यह भी",
            "url": "https://ncert.nic.in/textbook/pdf/jhks110.pdf",
            "size": "1.2 MB"
          },
          {
            "id": "jhks1dd",
            "title": "Full NCERT book – क्षितिज भाग 2 (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jhks1dd.zip",
            "size": "10.7 MB"
          }
        ]
      },
      {
        "id": "jhks111",
        "number": 11,
        "title": "यतींद्र मिश्र – नौबतखाने में इबादत",
        "description": "NCERT क्षितिज भाग 2",
        "book": "क्षितिज भाग 2",
        "topics": [],
        "videos": [
          {
            "id": "RgUyGqDObjk",
            "title": "Naubatkhane Me Ibadat Detailed Explanation | Class10 Hindi (Course-A) Kshitij-2 Ch-11 CBSE 2025-26",
            "url": "https://www.youtube.com/watch?v=RgUyGqDObjk",
            "thumbnail": "https://i.ytimg.com/vi/RgUyGqDObjk/hqdefault.jpg",
            "duration": "",
            "channel": "Rupali Verma"
          }
        ],
        "pdfs": [
          {
            "id": "jhks111",
            "title": "NCERT Textbook – यतींद्र मिश्र – नौबतखाने में इबादत",
            "url": "https://ncert.nic.in/textbook/pdf/jhks111.pdf",
            "size": "1.0 MB"
          },
          {
            "id": "jhks1dd",
            "title": "Full NCERT book – क्षितिज भाग 2 (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jhks1dd.zip",
            "size": "10.7 MB"
          }
        ]
      },
      {
        "id": "jhks112",
        "number": 12,
        "title": "भदंत आनंद कौसल्यायन – संस्कृति",
        "description": "NCERT क्षितिज भाग 2",
        "book": "क्षितिज भाग 2",
        "topics": [],
        "videos": [
          {
            "id": "KYcdm0SKmcg",
            "title": "Sanskriti class 10 English Explanation | Class 10 Chapter Sanskriti English Summary #zest2learn",
            "url": "https://www.youtube.com/watch?v=KYcdm0SKmcg",
            "thumbnail": "https://i.ytimg.com/vi/KYcdm0SKmcg/hqdefault.jpg",
            "duration": "",
            "channel": "Zest2learn"
          }
        ],
        "pdfs": [
          {
            "id": "jhks112",
            "title": "NCERT Textbook – भदंत आनंद कौसल्यायन – संस्कृति",
            "url": "https://ncert.nic.in/textbook/pdf/jhks112.pdf",
            "size": "0.7 MB"
          },
          {
            "id": "jhks1dd",
            "title": "Full NCERT book – क्षितिज भाग 2 (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jhks1dd.zip",
            "size": "10.7 MB"
          }
        ]
      },
      {
        "id": "jhkr101",
        "number": 13,
        "title": "माता का अँचल",
        "description": "NCERT कृतिका भाग 2",
        "book": "कृतिका भाग 2",
        "topics": [],
        "videos": [
          {
            "id": "HT1_MxC6R-I",
            "title": "Mata ka aanchal english explanation |Mata ka Aanchal Class 10 english meaning|mata ka anchal summary",
            "url": "https://www.youtube.com/watch?v=HT1_MxC6R-I",
            "thumbnail": "https://i.ytimg.com/vi/HT1_MxC6R-I/hqdefault.jpg",
            "duration": "",
            "channel": "Zest2learn"
          }
        ],
        "pdfs": [
          {
            "id": "jhkr101",
            "title": "NCERT Textbook – माता का अँचल",
            "url": "https://ncert.nic.in/textbook/pdf/jhkr101.pdf",
            "size": "1.0 MB"
          },
          {
            "id": "jhkr1dd",
            "title": "Full NCERT book – कृतिका भाग 2 (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jhkr1dd.zip",
            "size": "3.8 MB"
          }
        ]
      },
      {
        "id": "jhkr102",
        "number": 14,
        "title": "साना-साना हाथ जोड़ि...",
        "description": "NCERT कृतिका भाग 2",
        "book": "कृतिका भाग 2",
        "topics": [],
        "videos": [
          {
            "id": "VHWNBpZXneg",
            "title": "Sana Sana hath jodi english explanation | sana sana hath jodi cbse class 10 summary English",
            "url": "https://www.youtube.com/watch?v=VHWNBpZXneg",
            "thumbnail": "https://i.ytimg.com/vi/VHWNBpZXneg/hqdefault.jpg",
            "duration": "",
            "channel": "Zest2learn"
          }
        ],
        "pdfs": [
          {
            "id": "jhkr102",
            "title": "NCERT Textbook – साना-साना हाथ जोड़ि...",
            "url": "https://ncert.nic.in/textbook/pdf/jhkr102.pdf",
            "size": "1.3 MB"
          },
          {
            "id": "jhkr1dd",
            "title": "Full NCERT book – कृतिका भाग 2 (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jhkr1dd.zip",
            "size": "3.8 MB"
          }
        ]
      },
      {
        "id": "jhkr103",
        "number": 15,
        "title": "मैं क्यों लिखता हूँ?",
        "description": "NCERT कृतिका भाग 2",
        "book": "कृतिका भाग 2",
        "topics": [],
        "videos": [
          {
            "id": "T5oCHPVJQTo",
            "title": "Mai kyu likhta hu english summary | me kyu likhta hu class 10 | me kyu likhta hu English explanation",
            "url": "https://www.youtube.com/watch?v=T5oCHPVJQTo",
            "thumbnail": "https://i.ytimg.com/vi/T5oCHPVJQTo/hqdefault.jpg",
            "duration": "",
            "channel": "Zest2learn"
          }
        ],
        "pdfs": [
          {
            "id": "jhkr103",
            "title": "NCERT Textbook – मैं क्यों लिखता हूँ?",
            "url": "https://ncert.nic.in/textbook/pdf/jhkr103.pdf",
            "size": "0.5 MB"
          },
          {
            "id": "jhkr1dd",
            "title": "Full NCERT book – कृतिका भाग 2 (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jhkr1dd.zip",
            "size": "3.8 MB"
          }
        ]
      }
    ]
  },
  "social studies": {
    "10": [
      {
        "id": "jess301",
        "number": 1,
        "title": "The Rise of Nationalism in Europe",
        "description": "NCERT History – India and the Contemporary World II – Chapter 1",
        "book": "History – India and the Contemporary World II",
        "topics": [],
        "videos": [
          {
            "id": "Irp-Hev4_7A",
            "title": "The Rise of Nationalism in Europe Class 10 Line by Line Explanation from NCERT | CBSE Guidance",
            "url": "https://www.youtube.com/watch?v=Irp-Hev4_7A",
            "thumbnail": "https://i.ytimg.com/vi/Irp-Hev4_7A/hqdefault.jpg",
            "duration": "",
            "channel": "CBSE Guidance"
          }
        ],
        "pdfs": [
          {
            "id": "jess301",
            "title": "NCERT Textbook – The Rise of Nationalism in Europe",
            "url": "https://ncert.nic.in/textbook/pdf/jess301.pdf",
            "size": "5.4 MB"
          },
          {
            "id": "jess3dd",
            "title": "Full NCERT book – History – India and the Contemporary World II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jess3dd.zip",
            "size": "27.8 MB"
          }
        ]
      },
      {
        "id": "jess302",
        "number": 2,
        "title": "Nationalism in India",
        "description": "NCERT History – India and the Contemporary World II – Chapter 2",
        "book": "History – India and the Contemporary World II",
        "topics": [],
        "videos": [
          {
            "id": "YuqdmQB9-L0",
            "title": "Nationalism in India Class 10 Chapter 2 Line by Line Explanation | CBSE Guidance",
            "url": "https://www.youtube.com/watch?v=YuqdmQB9-L0",
            "thumbnail": "https://i.ytimg.com/vi/YuqdmQB9-L0/hqdefault.jpg",
            "duration": "",
            "channel": "CBSE Guidance"
          }
        ],
        "pdfs": [
          {
            "id": "jess302",
            "title": "NCERT Textbook – Nationalism in India",
            "url": "https://ncert.nic.in/textbook/pdf/jess302.pdf",
            "size": "4.8 MB"
          },
          {
            "id": "jess3dd",
            "title": "Full NCERT book – History – India and the Contemporary World II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jess3dd.zip",
            "size": "27.8 MB"
          }
        ]
      },
      {
        "id": "jess303",
        "number": 3,
        "title": "The Making of a Global World",
        "description": "NCERT History – India and the Contemporary World II – Chapter 3",
        "book": "History – India and the Contemporary World II",
        "topics": [],
        "videos": [
          {
            "id": "yJRiPDUb-BA",
            "title": "The Making of a Global World Class 10 | History Chapter 3 Explained Line by Line from NCERT Book",
            "url": "https://www.youtube.com/watch?v=yJRiPDUb-BA",
            "thumbnail": "https://i.ytimg.com/vi/yJRiPDUb-BA/hqdefault.jpg",
            "duration": "",
            "channel": "CBSE Guidance"
          }
        ],
        "pdfs": [
          {
            "id": "jess303",
            "title": "NCERT Textbook – The Making of a Global World",
            "url": "https://ncert.nic.in/textbook/pdf/jess303.pdf",
            "size": "5.8 MB"
          },
          {
            "id": "jess3dd",
            "title": "Full NCERT book – History – India and the Contemporary World II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jess3dd.zip",
            "size": "27.8 MB"
          }
        ]
      },
      {
        "id": "jess304",
        "number": 4,
        "title": "The Age of Industrialisation",
        "description": "NCERT History – India and the Contemporary World II – Chapter 4",
        "book": "History – India and the Contemporary World II",
        "topics": [],
        "videos": [
          {
            "id": "Ocvo-w9HJYY",
            "title": "CBSE Class 10 History - 5 | The Age Of Industrialisation | Full Chapter | NCERT Animation",
            "url": "https://www.youtube.com/watch?v=Ocvo-w9HJYY",
            "thumbnail": "https://i.ytimg.com/vi/Ocvo-w9HJYY/hqdefault.jpg",
            "duration": "",
            "channel": "Shiksha House Official"
          }
        ],
        "pdfs": [
          {
            "id": "jess304",
            "title": "NCERT Textbook – The Age of Industrialisation",
            "url": "https://ncert.nic.in/textbook/pdf/jess304.pdf",
            "size": "5.7 MB"
          },
          {
            "id": "jess3dd",
            "title": "Full NCERT book – History – India and the Contemporary World II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jess3dd.zip",
            "size": "27.8 MB"
          }
        ]
      },
      {
        "id": "jess305",
        "number": 5,
        "title": "Print Culture and the Modern World",
        "description": "NCERT History – India and the Contemporary World II – Chapter 5",
        "book": "History – India and the Contemporary World II",
        "topics": [],
        "videos": [
          {
            "id": "Oks9O8BNeZw",
            "title": "Print Culture and the Modern World Class 10 Full Chapter Line by Line Explanation",
            "url": "https://www.youtube.com/watch?v=Oks9O8BNeZw",
            "thumbnail": "https://i.ytimg.com/vi/Oks9O8BNeZw/hqdefault.jpg",
            "duration": "",
            "channel": "CBSE Guidance"
          }
        ],
        "pdfs": [
          {
            "id": "jess305",
            "title": "NCERT Textbook – Print Culture and the Modern World",
            "url": "https://ncert.nic.in/textbook/pdf/jess305.pdf",
            "size": "5.2 MB"
          },
          {
            "id": "jess3dd",
            "title": "Full NCERT book – History – India and the Contemporary World II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jess3dd.zip",
            "size": "27.8 MB"
          }
        ]
      },
      {
        "id": "jess101",
        "number": 6,
        "title": "Resources and Development",
        "description": "NCERT Geography – Contemporary India II – Chapter 6",
        "book": "Geography – Contemporary India II",
        "topics": [],
        "videos": [
          {
            "id": "G0FR_6orghY",
            "title": "Resources and Development Class 10 Geography Chapter 1 Line by Line Explanation",
            "url": "https://www.youtube.com/watch?v=G0FR_6orghY",
            "thumbnail": "https://i.ytimg.com/vi/G0FR_6orghY/hqdefault.jpg",
            "duration": "",
            "channel": "CBSE Guidance"
          }
        ],
        "pdfs": [
          {
            "id": "jess101",
            "title": "NCERT Textbook – Resources and Development",
            "url": "https://ncert.nic.in/textbook/pdf/jess101.pdf",
            "size": "1.7 MB"
          },
          {
            "id": "jess1dd",
            "title": "Full NCERT book – Geography – Contemporary India II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jess1dd.zip",
            "size": "14.7 MB"
          }
        ]
      },
      {
        "id": "jess102",
        "number": 7,
        "title": "Forest and Wildlife Resources",
        "description": "NCERT Geography – Contemporary India II – Chapter 7",
        "book": "Geography – Contemporary India II",
        "topics": [],
        "videos": [
          {
            "id": "2kyv4EzFa28",
            "title": "Forest and Wildlife Resources Chapter 2 Line by Line Explanation | CBSE Guidance",
            "url": "https://www.youtube.com/watch?v=2kyv4EzFa28",
            "thumbnail": "https://i.ytimg.com/vi/2kyv4EzFa28/hqdefault.jpg",
            "duration": "",
            "channel": "CBSE Guidance"
          }
        ],
        "pdfs": [
          {
            "id": "jess102",
            "title": "NCERT Textbook – Forest and Wildlife Resources",
            "url": "https://ncert.nic.in/textbook/pdf/jess102.pdf",
            "size": "1.5 MB"
          },
          {
            "id": "jess1dd",
            "title": "Full NCERT book – Geography – Contemporary India II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jess1dd.zip",
            "size": "14.7 MB"
          }
        ]
      },
      {
        "id": "jess103",
        "number": 8,
        "title": "Water Resources",
        "description": "NCERT Geography – Contemporary India II – Chapter 8",
        "book": "Geography – Contemporary India II",
        "topics": [],
        "videos": [
          {
            "id": "GN_WHvVw6nE",
            "title": "Water Resources Class 10 CBSE Line by Line Explanation from NCERT | CBSE Guidance",
            "url": "https://www.youtube.com/watch?v=GN_WHvVw6nE",
            "thumbnail": "https://i.ytimg.com/vi/GN_WHvVw6nE/hqdefault.jpg",
            "duration": "",
            "channel": "CBSE Guidance"
          }
        ],
        "pdfs": [
          {
            "id": "jess103",
            "title": "NCERT Textbook – Water Resources",
            "url": "https://ncert.nic.in/textbook/pdf/jess103.pdf",
            "size": "1.9 MB"
          },
          {
            "id": "jess1dd",
            "title": "Full NCERT book – Geography – Contemporary India II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jess1dd.zip",
            "size": "14.7 MB"
          }
        ]
      },
      {
        "id": "jess104",
        "number": 9,
        "title": "Agriculture",
        "description": "NCERT Geography – Contemporary India II – Chapter 9",
        "book": "Geography – Contemporary India II",
        "topics": [],
        "videos": [
          {
            "id": "tB67lgIMJ9Q",
            "title": "Agriculture Class 10 Geography Chapter 5 Line by Line Explanation from NCERT | CBSE Guidance",
            "url": "https://www.youtube.com/watch?v=tB67lgIMJ9Q",
            "thumbnail": "https://i.ytimg.com/vi/tB67lgIMJ9Q/hqdefault.jpg",
            "duration": "",
            "channel": "CBSE Guidance"
          }
        ],
        "pdfs": [
          {
            "id": "jess104",
            "title": "NCERT Textbook – Agriculture",
            "url": "https://ncert.nic.in/textbook/pdf/jess104.pdf",
            "size": "2.1 MB"
          },
          {
            "id": "jess1dd",
            "title": "Full NCERT book – Geography – Contemporary India II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jess1dd.zip",
            "size": "14.7 MB"
          }
        ]
      },
      {
        "id": "jess105",
        "number": 10,
        "title": "Minerals and Energy Resources",
        "description": "NCERT Geography – Contemporary India II – Chapter 10",
        "book": "Geography – Contemporary India II",
        "topics": [],
        "videos": [
          {
            "id": "dddXwLMa0v4",
            "title": "Minerals and Energy Resources Detailed Explanation from NCERT Line by Line | Chapter 5 Geography",
            "url": "https://www.youtube.com/watch?v=dddXwLMa0v4",
            "thumbnail": "https://i.ytimg.com/vi/dddXwLMa0v4/hqdefault.jpg",
            "duration": "",
            "channel": "CBSE Guidance"
          }
        ],
        "pdfs": [
          {
            "id": "jess105",
            "title": "NCERT Textbook – Minerals and Energy Resources",
            "url": "https://ncert.nic.in/textbook/pdf/jess105.pdf",
            "size": "2.6 MB"
          },
          {
            "id": "jess1dd",
            "title": "Full NCERT book – Geography – Contemporary India II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jess1dd.zip",
            "size": "14.7 MB"
          }
        ]
      },
      {
        "id": "jess106",
        "number": 11,
        "title": "Manufacturing Industries",
        "description": "NCERT Geography – Contemporary India II – Chapter 11",
        "book": "Geography – Contemporary India II",
        "topics": [],
        "videos": [
          {
            "id": "NZLvpTqglek",
            "title": "Manufacturing Industries Class 10 Geography Detailed Line by Line Explanation",
            "url": "https://www.youtube.com/watch?v=NZLvpTqglek",
            "thumbnail": "https://i.ytimg.com/vi/NZLvpTqglek/hqdefault.jpg",
            "duration": "",
            "channel": "CBSE Guidance"
          }
        ],
        "pdfs": [
          {
            "id": "jess106",
            "title": "NCERT Textbook – Manufacturing Industries",
            "url": "https://ncert.nic.in/textbook/pdf/jess106.pdf",
            "size": "1.6 MB"
          },
          {
            "id": "jess1dd",
            "title": "Full NCERT book – Geography – Contemporary India II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jess1dd.zip",
            "size": "14.7 MB"
          }
        ]
      },
      {
        "id": "jess107",
        "number": 12,
        "title": "Lifelines of National Economy",
        "description": "NCERT Geography – Contemporary India II – Chapter 12",
        "book": "Geography – Contemporary India II",
        "topics": [],
        "videos": [
          {
            "id": "xcl_Z_u1Ysg",
            "title": "\"Lifelines of National Economy\" CBSE Class 10 Geography Chapter 7 Explanation | Class 10 SST",
            "url": "https://www.youtube.com/watch?v=xcl_Z_u1Ysg",
            "thumbnail": "https://i.ytimg.com/vi/xcl_Z_u1Ysg/hqdefault.jpg",
            "duration": "",
            "channel": "SuccessCDs Education"
          }
        ],
        "pdfs": [
          {
            "id": "jess107",
            "title": "NCERT Textbook – Lifelines of National Economy",
            "url": "https://ncert.nic.in/textbook/pdf/jess107.pdf",
            "size": "2.1 MB"
          },
          {
            "id": "jess1dd",
            "title": "Full NCERT book – Geography – Contemporary India II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jess1dd.zip",
            "size": "14.7 MB"
          }
        ]
      },
      {
        "id": "jess401",
        "number": 13,
        "title": "Power-sharing",
        "description": "NCERT Political Science – Democratic Politics II – Chapter 13",
        "book": "Political Science – Democratic Politics II",
        "topics": [],
        "videos": [
          {
            "id": "9EZNx-lh5xQ",
            "title": "Power Sharing Chapter 1 Easy Line by Line Explanation | Class 10 Political Science",
            "url": "https://www.youtube.com/watch?v=9EZNx-lh5xQ",
            "thumbnail": "https://i.ytimg.com/vi/9EZNx-lh5xQ/hqdefault.jpg",
            "duration": "",
            "channel": "CBSE Guidance"
          }
        ],
        "pdfs": [
          {
            "id": "jess401",
            "title": "NCERT Textbook – Power-sharing",
            "url": "https://ncert.nic.in/textbook/pdf/jess401.pdf",
            "size": "1.8 MB"
          },
          {
            "id": "jess4dd",
            "title": "Full NCERT book – Political Science – Democratic Politics II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jess4dd.zip",
            "size": "12.8 MB"
          }
        ]
      },
      {
        "id": "jess402",
        "number": 14,
        "title": "Federalism",
        "description": "NCERT Political Science – Democratic Politics II – Chapter 14",
        "book": "Political Science – Democratic Politics II",
        "topics": [],
        "videos": [
          {
            "id": "TiETvpQluvY",
            "title": "Federalism Class 10 NCERT Line by Line Explanation | Chapter 2 Political Science",
            "url": "https://www.youtube.com/watch?v=TiETvpQluvY",
            "thumbnail": "https://i.ytimg.com/vi/TiETvpQluvY/hqdefault.jpg",
            "duration": "",
            "channel": "CBSE Guidance"
          }
        ],
        "pdfs": [
          {
            "id": "jess402",
            "title": "NCERT Textbook – Federalism",
            "url": "https://ncert.nic.in/textbook/pdf/jess402.pdf",
            "size": "2.6 MB"
          },
          {
            "id": "jess4dd",
            "title": "Full NCERT book – Political Science – Democratic Politics II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jess4dd.zip",
            "size": "12.8 MB"
          }
        ]
      },
      {
        "id": "jess403",
        "number": 15,
        "title": "Gender, Religion and Caste",
        "description": "NCERT Political Science – Democratic Politics II – Chapter 15",
        "book": "Political Science – Democratic Politics II",
        "topics": [],
        "videos": [
          {
            "id": "AefnmXw4olI",
            "title": "Gender, Religion, and Caste (Chapter 3) Class 10 NCERT Line by Line Explained",
            "url": "https://www.youtube.com/watch?v=AefnmXw4olI",
            "thumbnail": "https://i.ytimg.com/vi/AefnmXw4olI/hqdefault.jpg",
            "duration": "",
            "channel": "CBSE Guidance"
          }
        ],
        "pdfs": [
          {
            "id": "jess403",
            "title": "NCERT Textbook – Gender, Religion and Caste",
            "url": "https://ncert.nic.in/textbook/pdf/jess403.pdf",
            "size": "2.2 MB"
          },
          {
            "id": "jess4dd",
            "title": "Full NCERT book – Political Science – Democratic Politics II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jess4dd.zip",
            "size": "12.8 MB"
          }
        ]
      },
      {
        "id": "jess404",
        "number": 16,
        "title": "Political Parties",
        "description": "NCERT Political Science – Democratic Politics II – Chapter 16",
        "book": "Political Science – Democratic Politics II",
        "topics": [],
        "videos": [
          {
            "id": "c4ru7Rteghg",
            "title": "Political Parties Class 10 NCERT Full Chapter Line by Line Explanation",
            "url": "https://www.youtube.com/watch?v=c4ru7Rteghg",
            "thumbnail": "https://i.ytimg.com/vi/c4ru7Rteghg/hqdefault.jpg",
            "duration": "",
            "channel": "CBSE Guidance"
          }
        ],
        "pdfs": [
          {
            "id": "jess404",
            "title": "NCERT Textbook – Political Parties",
            "url": "https://ncert.nic.in/textbook/pdf/jess404.pdf",
            "size": "3.4 MB"
          },
          {
            "id": "jess4dd",
            "title": "Full NCERT book – Political Science – Democratic Politics II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jess4dd.zip",
            "size": "12.8 MB"
          }
        ]
      },
      {
        "id": "jess405",
        "number": 17,
        "title": "Outcomes of Democracy",
        "description": "NCERT Political Science – Democratic Politics II – Chapter 17",
        "book": "Political Science – Democratic Politics II",
        "topics": [],
        "videos": [
          {
            "id": "ifBxkpZQwH0",
            "title": "Outcomes Of Democracy In One Shot | Outcomes Of Democracy Class 10 | Class 10 Outcomes Of Democracy",
            "url": "https://www.youtube.com/watch?v=ifBxkpZQwH0",
            "thumbnail": "https://i.ytimg.com/vi/ifBxkpZQwH0/hqdefault.jpg",
            "duration": "",
            "channel": "BaBa Bangali Ka Gyan"
          }
        ],
        "pdfs": [
          {
            "id": "jess405",
            "title": "NCERT Textbook – Outcomes of Democracy",
            "url": "https://ncert.nic.in/textbook/pdf/jess405.pdf",
            "size": "2.1 MB"
          },
          {
            "id": "jess4dd",
            "title": "Full NCERT book – Political Science – Democratic Politics II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jess4dd.zip",
            "size": "12.8 MB"
          }
        ]
      },
      {
        "id": "jess201",
        "number": 18,
        "title": "Development",
        "description": "NCERT Economics – Understanding Economic Development – Chapter 18",
        "book": "Economics – Understanding Economic Development",
        "topics": [],
        "videos": [
          {
            "id": "kNBjsI4N3Yo",
            "title": "Development class 10 economics full chapter (Animation) | Class 10 economics chapter 1 One shot",
            "url": "https://www.youtube.com/watch?v=kNBjsI4N3Yo",
            "thumbnail": "https://i.ytimg.com/vi/kNBjsI4N3Yo/hqdefault.jpg",
            "duration": "",
            "channel": "BaBa Bangali Ka Gyan"
          }
        ],
        "pdfs": [
          {
            "id": "jess201",
            "title": "NCERT Textbook – Development",
            "url": "https://ncert.nic.in/textbook/pdf/jess201.pdf",
            "size": "2.4 MB"
          },
          {
            "id": "jess2dd",
            "title": "Full NCERT book – Economics – Understanding Economic Development (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jess2dd.zip",
            "size": "15.6 MB"
          }
        ]
      },
      {
        "id": "jess202",
        "number": 19,
        "title": "Sectors of the Indian Economy",
        "description": "NCERT Economics – Understanding Economic Development – Chapter 19",
        "book": "Economics – Understanding Economic Development",
        "topics": [],
        "videos": [
          {
            "id": "CkfSrNAKhgI",
            "title": "CBSE Class 10 Economics   2 ¦ Sectors of Indian Economy ¦ Full Chapter ¦ NCERT Animation",
            "url": "https://www.youtube.com/watch?v=CkfSrNAKhgI",
            "thumbnail": "https://i.ytimg.com/vi/CkfSrNAKhgI/hqdefault.jpg",
            "duration": "",
            "channel": "Shiksha House Official"
          }
        ],
        "pdfs": [
          {
            "id": "jess202",
            "title": "NCERT Textbook – Sectors of the Indian Economy",
            "url": "https://ncert.nic.in/textbook/pdf/jess202.pdf",
            "size": "2.6 MB"
          },
          {
            "id": "jess2dd",
            "title": "Full NCERT book – Economics – Understanding Economic Development (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jess2dd.zip",
            "size": "15.6 MB"
          }
        ]
      },
      {
        "id": "jess203",
        "number": 20,
        "title": "Money and Credit",
        "description": "NCERT Economics – Understanding Economic Development – Chapter 20",
        "book": "Economics – Understanding Economic Development",
        "topics": [],
        "videos": [
          {
            "id": "Z8s2hA91rHU",
            "title": "CBSE Class 10 Economics - 3 | Money and Credit | Full Chapter | NCERT Animation",
            "url": "https://www.youtube.com/watch?v=Z8s2hA91rHU",
            "thumbnail": "https://i.ytimg.com/vi/Z8s2hA91rHU/hqdefault.jpg",
            "duration": "",
            "channel": "Shiksha House Official"
          }
        ],
        "pdfs": [
          {
            "id": "jess203",
            "title": "NCERT Textbook – Money and Credit",
            "url": "https://ncert.nic.in/textbook/pdf/jess203.pdf",
            "size": "3.2 MB"
          },
          {
            "id": "jess2dd",
            "title": "Full NCERT book – Economics – Understanding Economic Development (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jess2dd.zip",
            "size": "15.6 MB"
          }
        ]
      },
      {
        "id": "jess204",
        "number": 21,
        "title": "Globalisation and the Indian Economy",
        "description": "NCERT Economics – Understanding Economic Development – Chapter 21",
        "book": "Economics – Understanding Economic Development",
        "topics": [],
        "videos": [
          {
            "id": "Wrd2Kk92LNg",
            "title": "Globalisation and the Indian Economy in One Shot | CBSE Class 10 Economics Chapter 4 | Vedantu SST",
            "url": "https://www.youtube.com/watch?v=Wrd2Kk92LNg",
            "thumbnail": "https://i.ytimg.com/vi/Wrd2Kk92LNg/hqdefault.jpg",
            "duration": "",
            "channel": "Vedantu- CBSE Topper"
          }
        ],
        "pdfs": [
          {
            "id": "jess204",
            "title": "NCERT Textbook – Globalisation and the Indian Economy",
            "url": "https://ncert.nic.in/textbook/pdf/jess204.pdf",
            "size": "3.4 MB"
          },
          {
            "id": "jess2dd",
            "title": "Full NCERT book – Economics – Understanding Economic Development (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jess2dd.zip",
            "size": "15.6 MB"
          }
        ]
      },
      {
        "id": "jess205",
        "number": 22,
        "title": "Consumer Rights",
        "description": "NCERT Economics – Understanding Economic Development – Chapter 22",
        "book": "Economics – Understanding Economic Development",
        "topics": [],
        "videos": [
          {
            "id": "JXzGZVXeO_s",
            "title": "Consumer Rights Class 10 Economics Chapter 5 One Shot (Full Chapter) | NCERT",
            "url": "https://www.youtube.com/watch?v=JXzGZVXeO_s",
            "thumbnail": "https://i.ytimg.com/vi/JXzGZVXeO_s/hqdefault.jpg",
            "duration": "",
            "channel": "Gurukul by Oswal "
          }
        ],
        "pdfs": [
          {
            "id": "jess205",
            "title": "NCERT Textbook – Consumer Rights",
            "url": "https://ncert.nic.in/textbook/pdf/jess205.pdf",
            "size": "3.0 MB"
          },
          {
            "id": "jess2dd",
            "title": "Full NCERT book – Economics – Understanding Economic Development (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/jess2dd.zip",
            "size": "15.6 MB"
          }
        ]
      }
    ]
  },
  "physics": {
    "11": [
      {
        "id": "keph101",
        "number": 1,
        "title": "Units and Measurement",
        "description": "NCERT Physics Part I – Chapter 1",
        "book": "Physics Part I",
        "topics": [],
        "videos": [
          {
            "id": "v1_PvRIykCs",
            "title": "CBSE Class 11 Physics   2 ¦ Units and Measurements ¦  Full Chapter ¦ NCERT Animation ¦ JEE NEET CBSE",
            "url": "https://www.youtube.com/watch?v=v1_PvRIykCs",
            "thumbnail": "https://i.ytimg.com/vi/v1_PvRIykCs/hqdefault.jpg",
            "duration": "",
            "channel": "Shiksha House Official"
          }
        ],
        "pdfs": [
          {
            "id": "keph101",
            "title": "NCERT Textbook – Units and Measurement",
            "url": "https://ncert.nic.in/textbook/pdf/keph101.pdf",
            "size": "1.1 MB"
          },
          {
            "id": "keph1dd",
            "title": "Full NCERT book – Physics Part I (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/keph1dd.zip",
            "size": "18.8 MB"
          }
        ]
      },
      {
        "id": "keph102",
        "number": 2,
        "title": "Motion in a Straight Line",
        "description": "NCERT Physics Part I – Chapter 2",
        "book": "Physics Part I",
        "topics": [],
        "videos": [
          {
            "id": "hzIP3ECrGJo",
            "title": "CBSE Class 11 Physics - 3 | Motion In A Straight Line |  Full Chapter | NCERT Animation | JEE NEET C",
            "url": "https://www.youtube.com/watch?v=hzIP3ECrGJo",
            "thumbnail": "https://i.ytimg.com/vi/hzIP3ECrGJo/hqdefault.jpg",
            "duration": "",
            "channel": "Shiksha House Official"
          }
        ],
        "pdfs": [
          {
            "id": "keph102",
            "title": "NCERT Textbook – Motion in a Straight Line",
            "url": "https://ncert.nic.in/textbook/pdf/keph102.pdf",
            "size": "1.4 MB"
          },
          {
            "id": "keph1dd",
            "title": "Full NCERT book – Physics Part I (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/keph1dd.zip",
            "size": "18.8 MB"
          }
        ]
      },
      {
        "id": "keph103",
        "number": 3,
        "title": "Motion in a Plane",
        "description": "NCERT Physics Part I – Chapter 3",
        "book": "Physics Part I",
        "topics": [],
        "videos": [
          {
            "id": "DLjgka69URU",
            "title": "CBSE Class 11 Physics - 4 | Motion in a Plane |  Full Chapter | NCERT Animation | JEE NEET CBSE",
            "url": "https://www.youtube.com/watch?v=DLjgka69URU",
            "thumbnail": "https://i.ytimg.com/vi/DLjgka69URU/hqdefault.jpg",
            "duration": "",
            "channel": "Shiksha House Official"
          }
        ],
        "pdfs": [
          {
            "id": "keph103",
            "title": "NCERT Textbook – Motion in a Plane",
            "url": "https://ncert.nic.in/textbook/pdf/keph103.pdf",
            "size": "2.1 MB"
          },
          {
            "id": "keph1dd",
            "title": "Full NCERT book – Physics Part I (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/keph1dd.zip",
            "size": "18.8 MB"
          }
        ]
      },
      {
        "id": "keph104",
        "number": 4,
        "title": "Laws of Motion",
        "description": "NCERT Physics Part I – Chapter 4",
        "book": "Physics Part I",
        "topics": [],
        "videos": [
          {
            "id": "RX1B67J88NQ",
            "title": "CBSE Class 11 Physics - 5 | Laws of Motion |  Full Chapter | NCERT Animation | JEE NEET CBSE",
            "url": "https://www.youtube.com/watch?v=RX1B67J88NQ",
            "thumbnail": "https://i.ytimg.com/vi/RX1B67J88NQ/hqdefault.jpg",
            "duration": "",
            "channel": "Shiksha House Official"
          }
        ],
        "pdfs": [
          {
            "id": "keph104",
            "title": "NCERT Textbook – Laws of Motion",
            "url": "https://ncert.nic.in/textbook/pdf/keph104.pdf",
            "size": "2.0 MB"
          },
          {
            "id": "keph1dd",
            "title": "Full NCERT book – Physics Part I (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/keph1dd.zip",
            "size": "18.8 MB"
          }
        ]
      },
      {
        "id": "keph105",
        "number": 5,
        "title": "Work, Energy and Power",
        "description": "NCERT Physics Part I – Chapter 5",
        "book": "Physics Part I",
        "topics": [],
        "videos": [
          {
            "id": "dhNhg9t3Lhw",
            "title": "Work Energy And Power class 11 One Shot 🔥 | NCERT  + Derivations | Physics Chapter 5 By Akshay Sir",
            "url": "https://www.youtube.com/watch?v=dhNhg9t3Lhw",
            "thumbnail": "https://i.ytimg.com/vi/dhNhg9t3Lhw/hqdefault.jpg",
            "duration": "",
            "channel": "PW Class 11 Science"
          }
        ],
        "pdfs": [
          {
            "id": "keph105",
            "title": "NCERT Textbook – Work, Energy and Power",
            "url": "https://ncert.nic.in/textbook/pdf/keph105.pdf",
            "size": "1.9 MB"
          },
          {
            "id": "keph1dd",
            "title": "Full NCERT book – Physics Part I (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/keph1dd.zip",
            "size": "18.8 MB"
          }
        ]
      },
      {
        "id": "keph106",
        "number": 6,
        "title": "System of Particles and Rotational Motion",
        "description": "NCERT Physics Part I – Chapter 6",
        "book": "Physics Part I",
        "topics": [],
        "videos": [
          {
            "id": "mR_6KPV2Zjk",
            "title": "CBSE Class 11 Physics - 7 | System Of Particles and Rotational Motion |  Full Chapter | NCERT Animat",
            "url": "https://www.youtube.com/watch?v=mR_6KPV2Zjk",
            "thumbnail": "https://i.ytimg.com/vi/mR_6KPV2Zjk/hqdefault.jpg",
            "duration": "",
            "channel": "Shiksha House Official"
          }
        ],
        "pdfs": [
          {
            "id": "keph106",
            "title": "NCERT Textbook – System of Particles and Rotational Motion",
            "url": "https://ncert.nic.in/textbook/pdf/keph106.pdf",
            "size": "4.0 MB"
          },
          {
            "id": "keph1dd",
            "title": "Full NCERT book – Physics Part I (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/keph1dd.zip",
            "size": "18.8 MB"
          }
        ]
      },
      {
        "id": "keph107",
        "number": 7,
        "title": "Gravitation",
        "description": "NCERT Physics Part I – Chapter 7",
        "book": "Physics Part I",
        "topics": [],
        "videos": [
          {
            "id": "J2-PpzuaacE",
            "title": "CBSE Class 11 Physics - 8 | Gravitation |  Full Chapter | NCERT Animation | JEE NEET CBSE",
            "url": "https://www.youtube.com/watch?v=J2-PpzuaacE",
            "thumbnail": "https://i.ytimg.com/vi/J2-PpzuaacE/hqdefault.jpg",
            "duration": "",
            "channel": "Shiksha House Official"
          }
        ],
        "pdfs": [
          {
            "id": "keph107",
            "title": "NCERT Textbook – Gravitation",
            "url": "https://ncert.nic.in/textbook/pdf/keph107.pdf",
            "size": "1.7 MB"
          },
          {
            "id": "keph1dd",
            "title": "Full NCERT book – Physics Part I (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/keph1dd.zip",
            "size": "18.8 MB"
          }
        ]
      },
      {
        "id": "keph201",
        "number": 8,
        "title": "Mechanical Properties of Solids",
        "description": "NCERT Physics Part II – Chapter 8",
        "book": "Physics Part II",
        "topics": [],
        "videos": [
          {
            "id": "5wHjxNSPouQ",
            "title": "CBSE Class 11 Physics - 9 |  Mechanical Properties of Solids |  Full Chapter | NCERT Animation | JEE",
            "url": "https://www.youtube.com/watch?v=5wHjxNSPouQ",
            "thumbnail": "https://i.ytimg.com/vi/5wHjxNSPouQ/hqdefault.jpg",
            "duration": "",
            "channel": "Shiksha House Official"
          }
        ],
        "pdfs": [
          {
            "id": "keph201",
            "title": "NCERT Textbook – Mechanical Properties of Solids",
            "url": "https://ncert.nic.in/textbook/pdf/keph201.pdf",
            "size": "1.2 MB"
          },
          {
            "id": "keph2dd",
            "title": "Full NCERT book – Physics Part II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/keph2dd.zip",
            "size": "13.2 MB"
          }
        ]
      },
      {
        "id": "keph202",
        "number": 9,
        "title": "Mechanical Properties of Fluids",
        "description": "NCERT Physics Part II – Chapter 9",
        "book": "Physics Part II",
        "topics": [],
        "videos": [
          {
            "id": "Tdn_NkQFF3M",
            "title": "CBSE Class 11 Physics - 10 |  Mechanical Properties of Fluids |  Full Chapter | NCERT Animation | JE",
            "url": "https://www.youtube.com/watch?v=Tdn_NkQFF3M",
            "thumbnail": "https://i.ytimg.com/vi/Tdn_NkQFF3M/hqdefault.jpg",
            "duration": "",
            "channel": "Shiksha House Official"
          }
        ],
        "pdfs": [
          {
            "id": "keph202",
            "title": "NCERT Textbook – Mechanical Properties of Fluids",
            "url": "https://ncert.nic.in/textbook/pdf/keph202.pdf",
            "size": "2.1 MB"
          },
          {
            "id": "keph2dd",
            "title": "Full NCERT book – Physics Part II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/keph2dd.zip",
            "size": "13.2 MB"
          }
        ]
      },
      {
        "id": "keph203",
        "number": 10,
        "title": "Thermal Properties of Matter",
        "description": "NCERT Physics Part II – Chapter 10",
        "book": "Physics Part II",
        "topics": [],
        "videos": [
          {
            "id": "hz22apRERW0",
            "title": "CBSE Class 11 Physics - 11 |  Thermal Properties of Matter |  Full Chapter | NCERT Animation | JEE N",
            "url": "https://www.youtube.com/watch?v=hz22apRERW0",
            "thumbnail": "https://i.ytimg.com/vi/hz22apRERW0/hqdefault.jpg",
            "duration": "",
            "channel": "Shiksha House Official"
          }
        ],
        "pdfs": [
          {
            "id": "keph203",
            "title": "NCERT Textbook – Thermal Properties of Matter",
            "url": "https://ncert.nic.in/textbook/pdf/keph203.pdf",
            "size": "2.2 MB"
          },
          {
            "id": "keph2dd",
            "title": "Full NCERT book – Physics Part II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/keph2dd.zip",
            "size": "13.2 MB"
          }
        ]
      },
      {
        "id": "keph204",
        "number": 11,
        "title": "Thermodynamics",
        "description": "NCERT Physics Part II – Chapter 11",
        "book": "Physics Part II",
        "topics": [],
        "videos": [
          {
            "id": "Wg6kTB3yYjM",
            "title": "CBSE Class 11 Physics - 12 |  Thermodynamics |  Full Chapter | NCERT Animation | JEE NEET CBSE",
            "url": "https://www.youtube.com/watch?v=Wg6kTB3yYjM",
            "thumbnail": "https://i.ytimg.com/vi/Wg6kTB3yYjM/hqdefault.jpg",
            "duration": "",
            "channel": "Shiksha House Official"
          }
        ],
        "pdfs": [
          {
            "id": "keph204",
            "title": "NCERT Textbook – Thermodynamics",
            "url": "https://ncert.nic.in/textbook/pdf/keph204.pdf",
            "size": "1.7 MB"
          },
          {
            "id": "keph2dd",
            "title": "Full NCERT book – Physics Part II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/keph2dd.zip",
            "size": "13.2 MB"
          }
        ]
      },
      {
        "id": "keph205",
        "number": 12,
        "title": "Kinetic Theory",
        "description": "NCERT Physics Part II – Chapter 12",
        "book": "Physics Part II",
        "topics": [],
        "videos": [
          {
            "id": "k4FvOpHU0jo",
            "title": "Kinetic Theory Of Gases Class 11 Physics One Shot  🔥 | NCERT + Derivations | Physics Chapter 12",
            "url": "https://www.youtube.com/watch?v=k4FvOpHU0jo",
            "thumbnail": "https://i.ytimg.com/vi/k4FvOpHU0jo/hqdefault.jpg",
            "duration": "",
            "channel": "PW Class 11 Science"
          }
        ],
        "pdfs": [
          {
            "id": "keph205",
            "title": "NCERT Textbook – Kinetic Theory",
            "url": "https://ncert.nic.in/textbook/pdf/keph205.pdf",
            "size": "1.4 MB"
          },
          {
            "id": "keph2dd",
            "title": "Full NCERT book – Physics Part II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/keph2dd.zip",
            "size": "13.2 MB"
          }
        ]
      },
      {
        "id": "keph206",
        "number": 13,
        "title": "Oscillations",
        "description": "NCERT Physics Part II – Chapter 13",
        "book": "Physics Part II",
        "topics": [],
        "videos": [
          {
            "id": "n0cEcXWPFCU",
            "title": "Oscillations Class 11 One Shot 🔥 | NCERT + Derivations | Physics Chapter 13 | by Akshay Tyagi Sir",
            "url": "https://www.youtube.com/watch?v=n0cEcXWPFCU",
            "thumbnail": "https://i.ytimg.com/vi/n0cEcXWPFCU/hqdefault.jpg",
            "duration": "",
            "channel": "PW Class 11 Science"
          }
        ],
        "pdfs": [
          {
            "id": "keph206",
            "title": "NCERT Textbook – Oscillations",
            "url": "https://ncert.nic.in/textbook/pdf/keph206.pdf",
            "size": "1.5 MB"
          },
          {
            "id": "keph2dd",
            "title": "Full NCERT book – Physics Part II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/keph2dd.zip",
            "size": "13.2 MB"
          }
        ]
      },
      {
        "id": "keph207",
        "number": 14,
        "title": "Waves",
        "description": "NCERT Physics Part II – Chapter 14",
        "book": "Physics Part II",
        "topics": [],
        "videos": [
          {
            "id": "p3vMfyGjfcM",
            "title": "Waves | Full Chapter in ONE SHOT | Chapter 14 | Class 11 Physics 🔥",
            "url": "https://www.youtube.com/watch?v=p3vMfyGjfcM",
            "thumbnail": "https://i.ytimg.com/vi/p3vMfyGjfcM/hqdefault.jpg",
            "duration": "",
            "channel": "PW Class 11 Science"
          }
        ],
        "pdfs": [
          {
            "id": "keph207",
            "title": "NCERT Textbook – Waves",
            "url": "https://ncert.nic.in/textbook/pdf/keph207.pdf",
            "size": "1.9 MB"
          },
          {
            "id": "keph2dd",
            "title": "Full NCERT book – Physics Part II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/keph2dd.zip",
            "size": "13.2 MB"
          }
        ]
      }
    ],
    "12": [
      {
        "id": "leph101",
        "number": 1,
        "title": "Electric Charges and Fields",
        "description": "NCERT Physics Part I – Chapter 1",
        "book": "Physics Part I",
        "topics": [],
        "videos": [
          {
            "id": "UryssX5yik4",
            "title": "Electric Charges & Fields, One Shot Video Class 12 Physics NCERT for CBSE Boards 2024",
            "url": "https://www.youtube.com/watch?v=UryssX5yik4",
            "thumbnail": "https://i.ytimg.com/vi/UryssX5yik4/hqdefault.jpg",
            "duration": "",
            "channel": "Arvind Academy"
          }
        ],
        "pdfs": [
          {
            "id": "leph101",
            "title": "NCERT Textbook – Electric Charges and Fields",
            "url": "https://ncert.nic.in/textbook/pdf/leph101.pdf",
            "size": "3.8 MB"
          },
          {
            "id": "leph1dd",
            "title": "Full NCERT book – Physics Part I (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/leph1dd.zip",
            "size": "21.5 MB"
          }
        ]
      },
      {
        "id": "leph102",
        "number": 2,
        "title": "Electrostatic Potential and Capacitance",
        "description": "NCERT Physics Part I – Chapter 2",
        "book": "Physics Part I",
        "topics": [],
        "videos": [
          {
            "id": "ZHwlzkLHPOo",
            "title": "Electric Potential & Capacitance, One Shot video, Class 12 Physics NCERT for CBSE Boards 2024",
            "url": "https://www.youtube.com/watch?v=ZHwlzkLHPOo",
            "thumbnail": "https://i.ytimg.com/vi/ZHwlzkLHPOo/hqdefault.jpg",
            "duration": "",
            "channel": "Arvind Academy"
          }
        ],
        "pdfs": [
          {
            "id": "leph102",
            "title": "NCERT Textbook – Electrostatic Potential and Capacitance",
            "url": "https://ncert.nic.in/textbook/pdf/leph102.pdf",
            "size": "3.7 MB"
          },
          {
            "id": "leph1dd",
            "title": "Full NCERT book – Physics Part I (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/leph1dd.zip",
            "size": "21.5 MB"
          }
        ]
      },
      {
        "id": "leph103",
        "number": 3,
        "title": "Current Electricity",
        "description": "NCERT Physics Part I – Chapter 3",
        "book": "Physics Part I",
        "topics": [],
        "videos": [
          {
            "id": "TOp-42Zy8dQ",
            "title": "Current Electricity, One shot video for Class 12 Physics NCERT for CBSE Boards 2024 @ArvindAcademy",
            "url": "https://www.youtube.com/watch?v=TOp-42Zy8dQ",
            "thumbnail": "https://i.ytimg.com/vi/TOp-42Zy8dQ/hqdefault.jpg",
            "duration": "",
            "channel": "Arvind Academy"
          }
        ],
        "pdfs": [
          {
            "id": "leph103",
            "title": "NCERT Textbook – Current Electricity",
            "url": "https://ncert.nic.in/textbook/pdf/leph103.pdf",
            "size": "2.1 MB"
          },
          {
            "id": "leph1dd",
            "title": "Full NCERT book – Physics Part I (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/leph1dd.zip",
            "size": "21.5 MB"
          }
        ]
      },
      {
        "id": "leph104",
        "number": 4,
        "title": "Moving Charges and Magnetism",
        "description": "NCERT Physics Part I – Chapter 4",
        "book": "Physics Part I",
        "topics": [],
        "videos": [
          {
            "id": "9ixeKog-iYQ",
            "title": "Moving Charges & Magnetism One shot video for Class 12 Physics NCERT for CBSE Boards 2024",
            "url": "https://www.youtube.com/watch?v=9ixeKog-iYQ",
            "thumbnail": "https://i.ytimg.com/vi/9ixeKog-iYQ/hqdefault.jpg",
            "duration": "",
            "channel": "Arvind Academy"
          }
        ],
        "pdfs": [
          {
            "id": "leph104",
            "title": "NCERT Textbook – Moving Charges and Magnetism",
            "url": "https://ncert.nic.in/textbook/pdf/leph104.pdf",
            "size": "3.5 MB"
          },
          {
            "id": "leph1dd",
            "title": "Full NCERT book – Physics Part I (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/leph1dd.zip",
            "size": "21.5 MB"
          }
        ]
      },
      {
        "id": "leph105",
        "number": 5,
        "title": "Magnetism and Matter",
        "description": "NCERT Physics Part I – Chapter 5",
        "book": "Physics Part I",
        "topics": [],
        "videos": [
          {
            "id": "RL0p9vXbdYI",
            "title": "CBSE Class 12 Physics - 5 | Magnetism and Matter |  Full Chapter | NCERT Animation | JEE NEET CBSE",
            "url": "https://www.youtube.com/watch?v=RL0p9vXbdYI",
            "thumbnail": "https://i.ytimg.com/vi/RL0p9vXbdYI/hqdefault.jpg",
            "duration": "",
            "channel": "Shiksha House Official"
          }
        ],
        "pdfs": [
          {
            "id": "leph105",
            "title": "NCERT Textbook – Magnetism and Matter",
            "url": "https://ncert.nic.in/textbook/pdf/leph105.pdf",
            "size": "1.8 MB"
          },
          {
            "id": "leph1dd",
            "title": "Full NCERT book – Physics Part I (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/leph1dd.zip",
            "size": "21.5 MB"
          }
        ]
      },
      {
        "id": "leph106",
        "number": 6,
        "title": "Electromagnetic Induction",
        "description": "NCERT Physics Part I – Chapter 6",
        "book": "Physics Part I",
        "topics": [],
        "videos": [
          {
            "id": "-OxeZlRtQfY",
            "title": "Electromagnetic Induction, One shot video for Class 12 Physics NCERT for CBSE Boards 2024",
            "url": "https://www.youtube.com/watch?v=-OxeZlRtQfY",
            "thumbnail": "https://i.ytimg.com/vi/-OxeZlRtQfY/hqdefault.jpg",
            "duration": "",
            "channel": "Arvind Academy"
          }
        ],
        "pdfs": [
          {
            "id": "leph106",
            "title": "NCERT Textbook – Electromagnetic Induction",
            "url": "https://ncert.nic.in/textbook/pdf/leph106.pdf",
            "size": "2.3 MB"
          },
          {
            "id": "leph1dd",
            "title": "Full NCERT book – Physics Part I (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/leph1dd.zip",
            "size": "21.5 MB"
          }
        ]
      },
      {
        "id": "leph107",
        "number": 7,
        "title": "Alternating Current",
        "description": "NCERT Physics Part I – Chapter 7",
        "book": "Physics Part I",
        "topics": [],
        "videos": [
          {
            "id": "PKcXMiDvxtk",
            "title": "Alternating Current, One shot video for Class 12 Physics NCERT for CBSE Boards 2024 @ArvindAcademy",
            "url": "https://www.youtube.com/watch?v=PKcXMiDvxtk",
            "thumbnail": "https://i.ytimg.com/vi/PKcXMiDvxtk/hqdefault.jpg",
            "duration": "",
            "channel": "Arvind Academy"
          }
        ],
        "pdfs": [
          {
            "id": "leph107",
            "title": "NCERT Textbook – Alternating Current",
            "url": "https://ncert.nic.in/textbook/pdf/leph107.pdf",
            "size": "2.3 MB"
          },
          {
            "id": "leph1dd",
            "title": "Full NCERT book – Physics Part I (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/leph1dd.zip",
            "size": "21.5 MB"
          }
        ]
      },
      {
        "id": "leph108",
        "number": 8,
        "title": "Electromagnetic Waves",
        "description": "NCERT Physics Part I – Chapter 8",
        "book": "Physics Part I",
        "topics": [],
        "videos": [
          {
            "id": "fGL3XPIVSeI",
            "title": "Electromagnetic Waves, One shot video for Class 12 Physics NCERT for CBSE Boards 2024",
            "url": "https://www.youtube.com/watch?v=fGL3XPIVSeI",
            "thumbnail": "https://i.ytimg.com/vi/fGL3XPIVSeI/hqdefault.jpg",
            "duration": "",
            "channel": "Arvind Academy"
          }
        ],
        "pdfs": [
          {
            "id": "leph108",
            "title": "NCERT Textbook – Electromagnetic Waves",
            "url": "https://ncert.nic.in/textbook/pdf/leph108.pdf",
            "size": "1.3 MB"
          },
          {
            "id": "leph1dd",
            "title": "Full NCERT book – Physics Part I (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/leph1dd.zip",
            "size": "21.5 MB"
          }
        ]
      },
      {
        "id": "leph201",
        "number": 9,
        "title": "Ray Optics and Optical Instruments",
        "description": "NCERT Physics Part II – Chapter 9",
        "book": "Physics Part II",
        "topics": [],
        "videos": [
          {
            "id": "aWZrNhD2S3k",
            "title": "Ray Optics And Optical Instruments Class 12 One Shot 🔥 | NCERT + Derivations | Physics Chapter 9",
            "url": "https://www.youtube.com/watch?v=aWZrNhD2S3k",
            "thumbnail": "https://i.ytimg.com/vi/aWZrNhD2S3k/hqdefault.jpg",
            "duration": "",
            "channel": "NCERT Wallah"
          }
        ],
        "pdfs": [
          {
            "id": "leph201",
            "title": "NCERT Textbook – Ray Optics and Optical Instruments",
            "url": "https://ncert.nic.in/textbook/pdf/leph201.pdf",
            "size": "3.2 MB"
          },
          {
            "id": "leph2dd",
            "title": "Full NCERT book – Physics Part II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/leph2dd.zip",
            "size": "15.0 MB"
          }
        ]
      },
      {
        "id": "leph202",
        "number": 10,
        "title": "Wave Optics",
        "description": "NCERT Physics Part II – Chapter 10",
        "book": "Physics Part II",
        "topics": [],
        "videos": [
          {
            "id": "Jx7YU6SZ0uw",
            "title": "Wave Optics, One shot video for Class 12 Physics NCERT for CBSE 2024 Subscribe @ArvindAcademy",
            "url": "https://www.youtube.com/watch?v=Jx7YU6SZ0uw",
            "thumbnail": "https://i.ytimg.com/vi/Jx7YU6SZ0uw/hqdefault.jpg",
            "duration": "",
            "channel": "Arvind Academy"
          }
        ],
        "pdfs": [
          {
            "id": "leph202",
            "title": "NCERT Textbook – Wave Optics",
            "url": "https://ncert.nic.in/textbook/pdf/leph202.pdf",
            "size": "2.6 MB"
          },
          {
            "id": "leph2dd",
            "title": "Full NCERT book – Physics Part II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/leph2dd.zip",
            "size": "15.0 MB"
          }
        ]
      },
      {
        "id": "leph203",
        "number": 11,
        "title": "Dual Nature of Radiation and Matter",
        "description": "NCERT Physics Part II – Chapter 11",
        "book": "Physics Part II",
        "topics": [],
        "videos": [
          {
            "id": "3RoTS5DM-fk",
            "title": "CBSE Class 12 Physics - 11 | Dual Nature of Radiation and Matter |  Full Chapter | NCERT Animation |",
            "url": "https://www.youtube.com/watch?v=3RoTS5DM-fk",
            "thumbnail": "https://i.ytimg.com/vi/3RoTS5DM-fk/hqdefault.jpg",
            "duration": "",
            "channel": "Shiksha House Official"
          }
        ],
        "pdfs": [
          {
            "id": "leph203",
            "title": "NCERT Textbook – Dual Nature of Radiation and Matter",
            "url": "https://ncert.nic.in/textbook/pdf/leph203.pdf",
            "size": "1.7 MB"
          },
          {
            "id": "leph2dd",
            "title": "Full NCERT book – Physics Part II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/leph2dd.zip",
            "size": "15.0 MB"
          }
        ]
      },
      {
        "id": "leph204",
        "number": 12,
        "title": "Atoms",
        "description": "NCERT Physics Part II – Chapter 12",
        "book": "Physics Part II",
        "topics": [],
        "videos": [
          {
            "id": "gLmA8UP1YPU",
            "title": "Atoms and Nuclei Class 12 Physics One Shot 🔥 | NCERT + Numericals | Chapters 12 and 13",
            "url": "https://www.youtube.com/watch?v=gLmA8UP1YPU",
            "thumbnail": "https://i.ytimg.com/vi/gLmA8UP1YPU/hqdefault.jpg",
            "duration": "",
            "channel": "NCERT Wallah"
          }
        ],
        "pdfs": [
          {
            "id": "leph204",
            "title": "NCERT Textbook – Atoms",
            "url": "https://ncert.nic.in/textbook/pdf/leph204.pdf",
            "size": "2.0 MB"
          },
          {
            "id": "leph2dd",
            "title": "Full NCERT book – Physics Part II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/leph2dd.zip",
            "size": "15.0 MB"
          }
        ]
      },
      {
        "id": "leph205",
        "number": 13,
        "title": "Nuclei",
        "description": "NCERT Physics Part II – Chapter 13",
        "book": "Physics Part II",
        "topics": [],
        "videos": [
          {
            "id": "2MQXGnjFoOo",
            "title": "Nuclei, One shot video for Class 12 Physics NCERT for CBSE Boards 2024 subscribe @ArvindAcademy",
            "url": "https://www.youtube.com/watch?v=2MQXGnjFoOo",
            "thumbnail": "https://i.ytimg.com/vi/2MQXGnjFoOo/hqdefault.jpg",
            "duration": "",
            "channel": "Arvind Academy"
          }
        ],
        "pdfs": [
          {
            "id": "leph205",
            "title": "NCERT Textbook – Nuclei",
            "url": "https://ncert.nic.in/textbook/pdf/leph205.pdf",
            "size": "1.7 MB"
          },
          {
            "id": "leph2dd",
            "title": "Full NCERT book – Physics Part II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/leph2dd.zip",
            "size": "15.0 MB"
          }
        ]
      },
      {
        "id": "leph206",
        "number": 14,
        "title": "Semiconductor Electronics: Materials, Devices and Simple Circuits",
        "description": "NCERT Physics Part II – Chapter 14",
        "book": "Physics Part II",
        "topics": [],
        "videos": [
          {
            "id": "XGc2OCsjIdk",
            "title": "Semiconductor 12 Physics One Shot 🔥 | NCERT Revision | VIJETA 2026",
            "url": "https://www.youtube.com/watch?v=XGc2OCsjIdk",
            "thumbnail": "https://i.ytimg.com/vi/XGc2OCsjIdk/hqdefault.jpg",
            "duration": "",
            "channel": "NCERT Wallah"
          }
        ],
        "pdfs": [
          {
            "id": "leph206",
            "title": "NCERT Textbook – Semiconductor Electronics: Materials, Devices and Simple Circuits",
            "url": "https://ncert.nic.in/textbook/pdf/leph206.pdf",
            "size": "1.8 MB"
          },
          {
            "id": "leph2dd",
            "title": "Full NCERT book – Physics Part II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/leph2dd.zip",
            "size": "15.0 MB"
          }
        ]
      }
    ]
  },
  "chemistry": {
    "11": [
      {
        "id": "kech101",
        "number": 1,
        "title": "Some Basic Concepts of Chemistry",
        "description": "NCERT Chemistry Part I – Chapter 1",
        "book": "Chemistry Part I",
        "topics": [
          "Importance of Chemistry",
          "Nature of Matter",
          "Properties of Matter and their Measurement",
          "Uncertainty in Measurement",
          "Laws of Chemical Combinations"
        ],
        "videos": [
          {
            "id": "BB43j3fu1E4",
            "title": "Some Basic Concepts of Chemistry Class 11 One Shot 🔥| NCERT + Equations + PYQs | Chemistry Chapter 1",
            "url": "https://www.youtube.com/watch?v=BB43j3fu1E4",
            "thumbnail": "https://i.ytimg.com/vi/BB43j3fu1E4/hqdefault.jpg",
            "duration": "",
            "channel": "PW Class 11 Science"
          }
        ],
        "pdfs": [
          {
            "id": "kech101",
            "title": "NCERT Textbook – Some Basic Concepts of Chemistry",
            "url": "https://ncert.nic.in/textbook/pdf/kech101.pdf",
            "size": "3.8 MB"
          },
          {
            "id": "kech1dd",
            "title": "Full NCERT book – Chemistry Part I (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/kech1dd.zip",
            "size": "27.8 MB"
          }
        ]
      },
      {
        "id": "kech102",
        "number": 2,
        "title": "Structure of Atom",
        "description": "NCERT Chemistry Part I – Chapter 2",
        "book": "Chemistry Part I",
        "topics": [
          "Discovery of Sub-atomic Particles",
          "Atomic Models",
          "Developments Leading to the Bohr’s Model of Atom",
          "Bohr’s Model for Hydrogen Atom",
          "Towards Quantum Mechanical Model of the Atom"
        ],
        "videos": [
          {
            "id": "S7uLXHDTamo",
            "title": "Structure of Atom Class 11 One Shot | CBSE 11th Chemistry Full Chapter-2 Atomic Structure Revision",
            "url": "https://www.youtube.com/watch?v=S7uLXHDTamo",
            "thumbnail": "https://i.ytimg.com/vi/S7uLXHDTamo/hqdefault.jpg",
            "duration": "",
            "channel": "Next Toppers - 11th Science"
          }
        ],
        "pdfs": [
          {
            "id": "kech102",
            "title": "NCERT Textbook – Structure of Atom",
            "url": "https://ncert.nic.in/textbook/pdf/kech102.pdf",
            "size": "5.2 MB"
          },
          {
            "id": "kech1dd",
            "title": "Full NCERT book – Chemistry Part I (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/kech1dd.zip",
            "size": "27.8 MB"
          }
        ]
      },
      {
        "id": "kech103",
        "number": 3,
        "title": "Classification of Elements and Periodicity in Properties",
        "description": "NCERT Chemistry Part I – Chapter 3",
        "book": "Chemistry Part I",
        "topics": [
          "Why do we Need to Classify Elements ?",
          "Genesis of Periodic Classification",
          "Modern Periodic Law and the Present Form of the Periodic Table",
          "Nomenclature of Elements with Atomic Numbers > 100",
          "Electronic Configurations of Elements and the Periodic Table"
        ],
        "videos": [
          {
            "id": "I55bzdbtY2k",
            "title": "Classification of Elements and Periodicity in Properties Class 11 | CBSE 11th Chapter-3 in One Shot",
            "url": "https://www.youtube.com/watch?v=I55bzdbtY2k",
            "thumbnail": "https://i.ytimg.com/vi/I55bzdbtY2k/hqdefault.jpg",
            "duration": "",
            "channel": "Next Toppers - 11th Science"
          }
        ],
        "pdfs": [
          {
            "id": "kech103",
            "title": "NCERT Textbook – Classification of Elements and Periodicity in Properties",
            "url": "https://ncert.nic.in/textbook/pdf/kech103.pdf",
            "size": "3.3 MB"
          },
          {
            "id": "kech1dd",
            "title": "Full NCERT book – Chemistry Part I (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/kech1dd.zip",
            "size": "27.8 MB"
          }
        ]
      },
      {
        "id": "kech104",
        "number": 4,
        "title": "Chemical Bonding and Molecular Structure",
        "description": "NCERT Chemistry Part I – Chapter 4",
        "book": "Chemistry Part I",
        "topics": [
          "Kössel-Lewis Approach to Chemical Bonding",
          "Ionic or Electrovalent Bond",
          "Bond Parameters",
          "The Valence Shell Electron Pair Repulsion (VSEPR) Theory",
          "Valence Bond Theory"
        ],
        "videos": [
          {
            "id": "qle-q0CxtJk",
            "title": "Chemical Bonding and Molecular Structure Class 11 One Shot | Class 11th Chemistry Full Chapter-4",
            "url": "https://www.youtube.com/watch?v=qle-q0CxtJk",
            "thumbnail": "https://i.ytimg.com/vi/qle-q0CxtJk/hqdefault.jpg",
            "duration": "",
            "channel": "Next Toppers - 11th Science"
          }
        ],
        "pdfs": [
          {
            "id": "kech104",
            "title": "NCERT Textbook – Chemical Bonding and Molecular Structure",
            "url": "https://ncert.nic.in/textbook/pdf/kech104.pdf",
            "size": "4.3 MB"
          },
          {
            "id": "kech1dd",
            "title": "Full NCERT book – Chemistry Part I (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/kech1dd.zip",
            "size": "27.8 MB"
          }
        ]
      },
      {
        "id": "kech105",
        "number": 5,
        "title": "Thermodynamics",
        "description": "NCERT Chemistry Part I – Chapter 5",
        "book": "Chemistry Part I",
        "topics": [
          "Thermodynamic Terms",
          "Applications",
          "Measurement of ∆U and ∆H: Calorimetry",
          "Enthalpy Change, ∆Rh Of A Reaction – Reaction Enthalpy",
          "Enthalpies for Different Types of Reactions"
        ],
        "videos": [
          {
            "id": "NzB2YwNndZw",
            "title": "Thermodynamics Chemistry Class 11 One Shot | 11th Chemistry Complete Chapter-5 | CBSE 2026-27 Exam",
            "url": "https://www.youtube.com/watch?v=NzB2YwNndZw",
            "thumbnail": "https://i.ytimg.com/vi/NzB2YwNndZw/hqdefault.jpg",
            "duration": "",
            "channel": "Next Toppers - 11th Science"
          }
        ],
        "pdfs": [
          {
            "id": "kech105",
            "title": "NCERT Textbook – Thermodynamics",
            "url": "https://ncert.nic.in/textbook/pdf/kech105.pdf",
            "size": "4.9 MB"
          },
          {
            "id": "kech1dd",
            "title": "Full NCERT book – Chemistry Part I (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/kech1dd.zip",
            "size": "27.8 MB"
          }
        ]
      },
      {
        "id": "kech106",
        "number": 6,
        "title": "Equilibrium",
        "description": "NCERT Chemistry Part I – Chapter 6",
        "book": "Chemistry Part I",
        "topics": [
          "Equilibrium in Physical Processes",
          "Equilibrium in Chemical Processes – Dynamic Equilibrium",
          "Law of Chemical Equilibrium and Equilibrium Constant",
          "Homogeneous Equilibria",
          "Heterogeneous Equilibria"
        ],
        "videos": [
          {
            "id": "A4Ab8xZmTU4",
            "title": "Equilibrium One Shot | Class 11th Chemistry Full Chapter-7 Revision | Tapur Ma'am | CBSE 2027",
            "url": "https://www.youtube.com/watch?v=A4Ab8xZmTU4",
            "thumbnail": "https://i.ytimg.com/vi/A4Ab8xZmTU4/hqdefault.jpg",
            "duration": "",
            "channel": "Next Toppers - 11th Science"
          }
        ],
        "pdfs": [
          {
            "id": "kech106",
            "title": "NCERT Textbook – Equilibrium",
            "url": "https://ncert.nic.in/textbook/pdf/kech106.pdf",
            "size": "5.4 MB"
          },
          {
            "id": "kech1dd",
            "title": "Full NCERT book – Chemistry Part I (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/kech1dd.zip",
            "size": "27.8 MB"
          }
        ]
      },
      {
        "id": "kech201",
        "number": 7,
        "title": "Redox Reactions",
        "description": "NCERT Chemistry Part II – Chapter 7",
        "book": "Chemistry Part II",
        "topics": [],
        "videos": [
          {
            "id": "X86UraGJtNk",
            "title": "Redox Reactions Class 11 One Shot | NCERT Chemistry Complete Chapter-7 Revision | CBSE 2026-27",
            "url": "https://www.youtube.com/watch?v=X86UraGJtNk",
            "thumbnail": "https://i.ytimg.com/vi/X86UraGJtNk/hqdefault.jpg",
            "duration": "",
            "channel": "Next Toppers - 11th Science"
          }
        ],
        "pdfs": [
          {
            "id": "kech201",
            "title": "NCERT Textbook – Redox Reactions",
            "url": "https://ncert.nic.in/textbook/pdf/kech201.pdf",
            "size": "1.8 MB"
          },
          {
            "id": "kech2dd",
            "title": "Full NCERT book – Chemistry Part II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/kech2dd.zip",
            "size": "9.9 MB"
          }
        ]
      },
      {
        "id": "kech202",
        "number": 8,
        "title": "Organic Chemistry – Some Basic Principles and Techniques",
        "description": "NCERT Chemistry Part II – Chapter 8",
        "book": "Chemistry Part II",
        "topics": [],
        "videos": [
          {
            "id": "soIba7r34ZM",
            "title": "Organic Chemistry Class 11 One Shot: Some Basic Principles and Techniques | CBSE 11th Chemistry",
            "url": "https://www.youtube.com/watch?v=soIba7r34ZM",
            "thumbnail": "https://i.ytimg.com/vi/soIba7r34ZM/hqdefault.jpg",
            "duration": "",
            "channel": "Next Toppers - 11th Science"
          }
        ],
        "pdfs": [
          {
            "id": "kech202",
            "title": "NCERT Textbook – Organic Chemistry – Some Basic Principles and Techniques",
            "url": "https://ncert.nic.in/textbook/pdf/kech202.pdf",
            "size": "4.3 MB"
          },
          {
            "id": "kech2dd",
            "title": "Full NCERT book – Chemistry Part II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/kech2dd.zip",
            "size": "9.9 MB"
          }
        ]
      },
      {
        "id": "kech203",
        "number": 9,
        "title": "Hydrocarbons",
        "description": "NCERT Chemistry Part II – Chapter 9",
        "book": "Chemistry Part II",
        "topics": [],
        "videos": [
          {
            "id": "SW98bpLnRlk",
            "title": "Hydrocarbons Chemistry Class 11 One Shot 🔥 | All Concepts + NCERT | Chemistry Chapter 13",
            "url": "https://www.youtube.com/watch?v=SW98bpLnRlk",
            "thumbnail": "https://i.ytimg.com/vi/SW98bpLnRlk/hqdefault.jpg",
            "duration": "",
            "channel": "PW Class 11 Science"
          }
        ],
        "pdfs": [
          {
            "id": "kech203",
            "title": "NCERT Textbook – Hydrocarbons",
            "url": "https://ncert.nic.in/textbook/pdf/kech203.pdf",
            "size": "3.1 MB"
          },
          {
            "id": "kech2dd",
            "title": "Full NCERT book – Chemistry Part II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/kech2dd.zip",
            "size": "9.9 MB"
          }
        ]
      }
    ],
    "12": [
      {
        "id": "lech101",
        "number": 1,
        "title": "Solutions",
        "description": "NCERT Chemistry Part I – Chapter 1",
        "book": "Chemistry Part I",
        "topics": [],
        "videos": [
          {
            "id": "MrQ5dvvNuVs",
            "title": "Solutions Chemistry Class 12 One Shot 🔥| All Concepts + NCERT + PYQs | Chemistry Chapter 1",
            "url": "https://www.youtube.com/watch?v=MrQ5dvvNuVs",
            "thumbnail": "https://i.ytimg.com/vi/MrQ5dvvNuVs/hqdefault.jpg",
            "duration": "",
            "channel": "NCERT Wallah"
          }
        ],
        "pdfs": [
          {
            "id": "lech101",
            "title": "NCERT Textbook – Solutions",
            "url": "https://ncert.nic.in/textbook/pdf/lech101.pdf",
            "size": "3.8 MB"
          },
          {
            "id": "lech1dd",
            "title": "Full NCERT book – Chemistry Part I (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/lech1dd.zip",
            "size": "21.6 MB"
          }
        ]
      },
      {
        "id": "lech102",
        "number": 2,
        "title": "Electrochemistry",
        "description": "NCERT Chemistry Part I – Chapter 2",
        "book": "Chemistry Part I",
        "topics": [],
        "videos": [
          {
            "id": "7_CbzRNGr9w",
            "title": "Electrochemistry Full Chapter in 60 Minutes | Class 12 Chemistry Chapter 2 | CBSE 2024 | Shilpi mam",
            "url": "https://www.youtube.com/watch?v=7_CbzRNGr9w",
            "thumbnail": "https://i.ytimg.com/vi/7_CbzRNGr9w/hqdefault.jpg",
            "duration": "",
            "channel": "Vedantu JEE Made Ejee"
          }
        ],
        "pdfs": [
          {
            "id": "lech102",
            "title": "NCERT Textbook – Electrochemistry",
            "url": "https://ncert.nic.in/textbook/pdf/lech102.pdf",
            "size": "4.2 MB"
          },
          {
            "id": "lech1dd",
            "title": "Full NCERT book – Chemistry Part I (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/lech1dd.zip",
            "size": "21.6 MB"
          }
        ]
      },
      {
        "id": "lech103",
        "number": 3,
        "title": "Chemical Kinetics",
        "description": "NCERT Chemistry Part I – Chapter 3",
        "book": "Chemistry Part I",
        "topics": [],
        "videos": [
          {
            "id": "5L6GvAPOUvM",
            "title": "CHEMICAL KINETICS ONE SHOT CLASS 12TH CHEMISTRY FOR BOARD 2027 |12TH CHEMISTRY CHAPTER 3 | MUNILSIR",
            "url": "https://www.youtube.com/watch?v=5L6GvAPOUvM",
            "thumbnail": "https://i.ytimg.com/vi/5L6GvAPOUvM/hqdefault.jpg",
            "duration": "",
            "channel": "Munil Sir"
          }
        ],
        "pdfs": [
          {
            "id": "lech103",
            "title": "NCERT Textbook – Chemical Kinetics",
            "url": "https://ncert.nic.in/textbook/pdf/lech103.pdf",
            "size": "3.8 MB"
          },
          {
            "id": "lech1dd",
            "title": "Full NCERT book – Chemistry Part I (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/lech1dd.zip",
            "size": "21.6 MB"
          }
        ]
      },
      {
        "id": "lech104",
        "number": 4,
        "title": "The d- and f-Block Elements",
        "description": "NCERT Chemistry Part I – Chapter 4",
        "book": "Chemistry Part I",
        "topics": [],
        "videos": [
          {
            "id": "RWDXhv2WXW8",
            "title": "d and f Block Elements in 60 Minutes | Class 12 Chemistry Chapter 8 | CBSE 2024 | Shilpi Mam",
            "url": "https://www.youtube.com/watch?v=RWDXhv2WXW8",
            "thumbnail": "https://i.ytimg.com/vi/RWDXhv2WXW8/hqdefault.jpg",
            "duration": "",
            "channel": "Vedantu JEE Made Ejee"
          }
        ],
        "pdfs": [
          {
            "id": "lech104",
            "title": "NCERT Textbook – The d- and f-Block Elements",
            "url": "https://ncert.nic.in/textbook/pdf/lech104.pdf",
            "size": "4.0 MB"
          },
          {
            "id": "lech1dd",
            "title": "Full NCERT book – Chemistry Part I (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/lech1dd.zip",
            "size": "21.6 MB"
          }
        ]
      },
      {
        "id": "lech105",
        "number": 5,
        "title": "Coordination Compounds",
        "description": "NCERT Chemistry Part I – Chapter 5",
        "book": "Chemistry Part I",
        "topics": [],
        "videos": [
          {
            "id": "ysV5DjRB0y0",
            "title": "  🚀 Coordination Compounds One Shot Class 12 Chemistry Chapter 5 Boards 2025-26 By Munil sir",
            "url": "https://www.youtube.com/watch?v=ysV5DjRB0y0",
            "thumbnail": "https://i.ytimg.com/vi/ysV5DjRB0y0/hqdefault.jpg",
            "duration": "",
            "channel": "Munil Sir"
          }
        ],
        "pdfs": [
          {
            "id": "lech105",
            "title": "NCERT Textbook – Coordination Compounds",
            "url": "https://ncert.nic.in/textbook/pdf/lech105.pdf",
            "size": "3.5 MB"
          },
          {
            "id": "lech1dd",
            "title": "Full NCERT book – Chemistry Part I (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/lech1dd.zip",
            "size": "21.6 MB"
          }
        ]
      },
      {
        "id": "lech201",
        "number": 6,
        "title": "Haloalkanes and Haloarenes",
        "description": "NCERT Chemistry Part II – Chapter 6",
        "book": "Chemistry Part II",
        "topics": [],
        "videos": [
          {
            "id": "Eagd_CQ1mmM",
            "title": "Haloalkanes and Haloarens One shot detailed lecture for class 12th chemistry board 2026 ",
            "url": "https://www.youtube.com/watch?v=Eagd_CQ1mmM",
            "thumbnail": "https://i.ytimg.com/vi/Eagd_CQ1mmM/hqdefault.jpg",
            "duration": "",
            "channel": "Munil Sir"
          }
        ],
        "pdfs": [
          {
            "id": "lech201",
            "title": "NCERT Textbook – Haloalkanes and Haloarenes",
            "url": "https://ncert.nic.in/textbook/pdf/lech201.pdf",
            "size": "4.1 MB"
          },
          {
            "id": "lech2dd",
            "title": "Full NCERT book – Chemistry Part II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/lech2dd.zip",
            "size": "19.5 MB"
          }
        ]
      },
      {
        "id": "lech202",
        "number": 7,
        "title": "Alcohols, Phenols and Ethers",
        "description": "NCERT Chemistry Part II – Chapter 7",
        "book": "Chemistry Part II",
        "topics": [],
        "videos": [
          {
            "id": "-GeaZIcwh8M",
            "title": "Alcohols, Phenols & Ethers | Detailed One Shot Lecture for board 2025-2026| Class 12 Chemistry",
            "url": "https://www.youtube.com/watch?v=-GeaZIcwh8M",
            "thumbnail": "https://i.ytimg.com/vi/-GeaZIcwh8M/hqdefault.jpg",
            "duration": "",
            "channel": "Munil Sir"
          }
        ],
        "pdfs": [
          {
            "id": "lech202",
            "title": "NCERT Textbook – Alcohols, Phenols and Ethers",
            "url": "https://ncert.nic.in/textbook/pdf/lech202.pdf",
            "size": "4.4 MB"
          },
          {
            "id": "lech2dd",
            "title": "Full NCERT book – Chemistry Part II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/lech2dd.zip",
            "size": "19.5 MB"
          }
        ]
      },
      {
        "id": "lech203",
        "number": 8,
        "title": "Aldehydes, Ketones and Carboxylic Acids",
        "description": "NCERT Chemistry Part II – Chapter 8",
        "book": "Chemistry Part II",
        "topics": [],
        "videos": [
          {
            "id": "u7lnqP1hP6w",
            "title": "Aldehydes, Ketones & Carboxylic Acids 60 Minutes | Class 12 Chemistry Ch 8 | CBSE 2024 | Shilpi Mam",
            "url": "https://www.youtube.com/watch?v=u7lnqP1hP6w",
            "thumbnail": "https://i.ytimg.com/vi/u7lnqP1hP6w/hqdefault.jpg",
            "duration": "",
            "channel": "Vedantu JEE Made Ejee"
          }
        ],
        "pdfs": [
          {
            "id": "lech203",
            "title": "NCERT Textbook – Aldehydes, Ketones and Carboxylic Acids",
            "url": "https://ncert.nic.in/textbook/pdf/lech203.pdf",
            "size": "4.2 MB"
          },
          {
            "id": "lech2dd",
            "title": "Full NCERT book – Chemistry Part II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/lech2dd.zip",
            "size": "19.5 MB"
          }
        ]
      },
      {
        "id": "lech204",
        "number": 9,
        "title": "Amines",
        "description": "NCERT Chemistry Part II – Chapter 9",
        "book": "Chemistry Part II",
        "topics": [],
        "videos": [
          {
            "id": "o-0gucjRuP8",
            "title": "Amines one shot  class 12th organic chemistry chapter 9 for boards 2026 by Munil sir",
            "url": "https://www.youtube.com/watch?v=o-0gucjRuP8",
            "thumbnail": "https://i.ytimg.com/vi/o-0gucjRuP8/hqdefault.jpg",
            "duration": "",
            "channel": "Munil Sir"
          }
        ],
        "pdfs": [
          {
            "id": "lech204",
            "title": "NCERT Textbook – Amines",
            "url": "https://ncert.nic.in/textbook/pdf/lech204.pdf",
            "size": "2.8 MB"
          },
          {
            "id": "lech2dd",
            "title": "Full NCERT book – Chemistry Part II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/lech2dd.zip",
            "size": "19.5 MB"
          }
        ]
      },
      {
        "id": "lech205",
        "number": 10,
        "title": "Biomolecules",
        "description": "NCERT Chemistry Part II – Chapter 10",
        "book": "Chemistry Part II",
        "topics": [],
        "videos": [
          {
            "id": "CNnqPoQQY0U",
            "title": "Biomolecules One Shot class 12th chemistry for Boards 2026 By Munil sir ",
            "url": "https://www.youtube.com/watch?v=CNnqPoQQY0U",
            "thumbnail": "https://i.ytimg.com/vi/CNnqPoQQY0U/hqdefault.jpg",
            "duration": "",
            "channel": "Munil Sir"
          }
        ],
        "pdfs": [
          {
            "id": "lech205",
            "title": "NCERT Textbook – Biomolecules",
            "url": "https://ncert.nic.in/textbook/pdf/lech205.pdf",
            "size": "3.0 MB"
          },
          {
            "id": "lech2dd",
            "title": "Full NCERT book – Chemistry Part II (ZIP)",
            "url": "https://ncert.nic.in/textbook/pdf/lech2dd.zip",
            "size": "19.5 MB"
          }
        ]
      }
    ]
  }
};

/** Returns the YouTube video ID for a watch/embed/short URL, or null for other URLs. */
export function getYouTubeId(url: string): string | null {
  const m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}

export function getChaptersForSubject(subject: string, classNumber: string): Chapter[] {
  const subjectKey = decodeURIComponent(subject).toLowerCase();
  return chapterData[subjectKey]?.[classNumber] || [];
}

export function getChapter(subject: string, classNumber: string, chapterId: string): Chapter | null {
  const chapters = getChaptersForSubject(subject, classNumber);
  return chapters.find(ch => ch.id === decodeURIComponent(chapterId)) || null;
}
