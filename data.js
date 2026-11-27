// Complete bilingual (Spanish -> Armenian) study dataset for 1.º ESO Lengua Castellana y Literatura.
// Pure JS module, flat file structure. Every single item from the curriculum is included.

export const INTRO_DATA = {
  titleEs: "PRUEBA DE LENGUA CASTELLANA Y LITERATURA — 1.º ESO",
  titleArm: "Իսպաներեն լեզվի և գրականության քննություն — 7-րդ դասարան",
  topics: [
    { es: "Resumen del texto", arm: "Տեքստի համառոտ շարադրանք" },
    { es: "Literatura culta y popular", arm: "Հեղինակային և ժողովրդական գրականություն" },
    { es: "Géneros literarios", arm: "Գրական ժանրեր" },
    { es: "Lenguaje literario", arm: "Գրական լեզու" },
    { es: "Figuras literarias", arm: "Գրական արտահայտչամիջոցներ" },
    { es: "Sentido figurado", arm: "Փոխաբերական իմաստ" }
  ]
};

// All 6 full exams (Examen 1, Examen 2, Examen 1 Narrativo, Examen 2 Lírico, Examen 3 Teatral, Examen escrito)
export const EXAMS_DATA = [
  {
    id: "examen-1",
    label: "EXAMEN 1 — Primer texto",
    genreTag: "Narrativa · 6 + 3 puntos",
    titleEs: "Un pequeño gesto, una gran alegría",
    titleArm: "Փոքրիկ քայլ, մեծ ուրախություն",
    textFormat: "prose",
    paragraphs: [
      {
        es: "Recuerdo aquella mañana de primavera en la que mi abuelo y yo decidimos visitar a nuestra vecina, doña Elena. Desde hacía varios meses, apenas salía de casa y pasaba las tardes contemplando el jardín desde su ventana.",
        arm: "Հիշում եմ գարնանային այն առավոտը, երբ պապիկս ու ես որոշեցինք այցելել մեր հարևանուհուն՝ տիկին Ելենային։ Արդեն մի քանի ամիս նա հազվադեպ էր տնից դուրս գալիս և կեսօրից հետո պատուհանից նայում էր այգուն։"
      },
      {
        es: "Mi abuelo preparó una cesta con fruta y unas flores. Mientras caminábamos hacia su casa, el viento acariciaba nuestros rostros y los pájaros anunciaban la llegada de un nuevo día.",
        arm: "Պապիկս պատրաստեց մրգերով և ծաղիկներով զամբյուղ։ Մինչ քայլում էինք դեպի նրա տունը, քամին շոյում էր մեր դեմքերը, իսկ թռչուններն ազդարարում էին նոր օրվա սկիզբը։",
        underlines: ["el viento acariciaba nuestros rostros"]
      },
      {
        es: "Cuando doña Elena abrió la puerta, su expresión cambió por completo. Nos invitó a pasar y comenzó a contarnos historias de su infancia. Sus recuerdos nos transportaron a lugares que nunca habíamos conocido.",
        arm: "Երբ տիկին Ելենան բացեց դուռը, նրա դեմքի արտահայտությունն ամբողջովին փոխվեց։ Նա մեզ ներս հրավիրեց և սկսեց պատմել իր մանկության պատմությունները։ Նրա հիշողությունները մեզ տեղափոխեցին այնպիսի վայրեր, որտեղ երբեք չէինք եղել։"
      },
      {
        es: "Al despedirnos, comprendí que aquel pequeño gesto había sido un rayo de luz en su vida. Desde entonces, aprendí que no hacen falta grandes riquezas para hacer feliz a alguien. A veces, nuestra compañía es el regalo más valioso que podemos ofrecer.",
        arm: "Հրաժեշտ տալիս հասկացա, որ այդ փոքրիկ քայլը լույսի շող էր դարձել նրա կյանքում։ Այդ օրվանից հասկացա, որ ինչ-որ մեկին երջանկացնելու համար մեծ հարստություն պետք չէ։ Երբեմն մեր ընկերակցությունն ամենաթանկ նվերն է, որ կարող ենք մատուցել։",
        underlines: ["un rayo de luz en su vida"]
      }
    ],
    questionsTitleEs: "1. Lee el texto y contesta a las preguntas (6 puntos)",
    questionsTitleArm: "Կարդա՛ տեքստը և պատասխանի՛ր հարցերին։",
    questions: [
      {
        letter: "A)",
        points: "1 punto",
        qEs: "Resume el texto.",
        qArm: "Համառոտ շարադրի՛ր տեքստը։",
        aEs: "El narrador y su abuelo visitan a una vecina que pasa mucho tiempo sola. La visita alegra a la mujer y el narrador comprende que la compañía y los pequeños gestos pueden hacer felices a los demás.",
        aArm: "Պատմողն ու նրա պապիկն այցելում են մի հարևանուհու, որը շատ ժամանակ է անցկացնում միայնակ։ Այցելությունն ուրախացնում է կնոջը, իսկ պատմողը հասկանում է, որ ընկերակցությունն ու փոքրիկ բարի արարքները կարող են երջանկացնել մարդկանց։"
      },
      {
        letter: "B)",
        points: "1 punto",
        qEs: "Justifica si este texto pertenece a la literatura culta o popular y por qué.",
        qArm: "Հիմնավորի՛ր՝ այս տեքստը պատկանում է հեղինակայի՞ն, թե՞ ժողովրդական գրականությանը։",
        aEs: "Pertenece a la literatura culta porque es un texto de creación individual, transmitido por escrito, con un lenguaje elaborado y recursos literarios. No procede de la tradición oral popular.",
        aArm: "Այն պատկանում է հեղինակային գրականությանը, քանի որ անհատական ստեղծագործություն է, փոխանցվում է գրավոր ձևով և պարունակում է մշակված լեզու ու գրական արտահայտչամիջոցներ։ Այն ժողովրդական բանավոր ավանդույթի մաս չէ։"
      },
      {
        letter: "C)",
        points: "1 punto",
        qEs: "Explica con tus palabras las dos expresiones subrayadas.",
        qArm: "Սեփական բառերով բացատրի՛ր ընդգծված երկու արտահայտությունները։",
        subItems: [
          {
            promptEs: "1. El viento acariciaba nuestros rostros.",
            promptArm: "Քամին շոյում էր մեր դեմքերը։",
            aEs: "El viento soplaba suavemente sobre sus caras.",
            aArm: "Քամին մեղմորեն փչում էր նրանց դեմքերին։"
          },
          {
            promptEs: "2. Un rayo de luz en su vida.",
            promptArm: "Լույսի շող նրա կյանքում։",
            aEs: "La visita le proporcionó felicidad, esperanza y alegría.",
            aArm: "Այցելությունը նրան երջանկություն, հույս և ուրախություն պարգևեց։"
          }
        ]
      },
      {
        letter: "D)",
        points: "1 punto",
        qEs: "¿Son figuras literarias las expresiones anteriores? ¿Cuáles? Justifica tu respuesta.",
        qArm: "Նախորդ արտահայտությունները գրական արտահայտչամիջոցնե՞ր են։ Որո՞նք են դրանք։ Հիմնավորի՛ր պատասխանդ։",
        aItems: [
          {
            es: "«El viento acariciaba nuestros rostros» es una personificación, porque se atribuye al viento una acción humana.",
            arm: "Առաջին արտահայտությունը անձնավորում է, քանի որ քամուն վերագրվում է մարդկային գործողություն։"
          },
          {
            es: "«Un rayo de luz en su vida» es una metáfora, porque se identifica la alegría con la luz.",
            arm: "Երկրորդ արտահայտությունը փոխաբերություն է, քանի որ ուրախությունը նույնացվում է լույսի հետ։"
          }
        ]
      },
      {
        letter: "E)",
        points: "1 punto",
        qEs: "¿A qué género literario pertenece el texto? Justifica tu respuesta con ejemplos.",
        qArm: "Ո՞ր գրական ժանրին է պատկանում տեքստը։ Հիմնավորի՛ր օրինակներով։",
        aEs: "Pertenece al género narrativo porque hay un narrador en primera persona que cuenta una historia, aparecen personajes y se desarrollan acontecimientos. Está escrito en prosa. Por ejemplo: «Mi abuelo y yo decidimos visitar a nuestra vecina».",
        aArm: "Այն պատկանում է պատմողական ժանրին, քանի որ կա առաջին դեմքով պատմող, կան կերպարներ և զարգացող իրադարձություններ։ Տեքստը գրված է արձակով։ Օրինակ՝ «Պապիկս ու ես որոշեցինք այցելել մեր հարևանուհուն»։"
      },
      {
        letter: "F)",
        points: "1 punto",
        qEs: "¿Dirías que este texto tiene lenguaje literario? Justifica tu respuesta.",
        qArm: "Կասեի՞ր, որ այս տեքստում օգտագործվում է գրական լեզու։ Հիմնավորի՛ր պատասխանդ։",
        aEs: "Sí, porque utiliza un lenguaje expresivo y cuidado, transmite emociones y contiene figuras literarias como la metáfora y la personificación.",
        aArm: "Այո՛, քանի որ օգտագործվում է արտահայտիչ և մշակված լեզու, փոխանցվում են զգացմունքներ և կիրառվում են գրական արտահայտչամիջոցներ, ինչպիսիք են փոխաբերությունն ու անձնավորումը։"
      }
    ],
    extraSection: {
      titleEs: "2. Identifica las figuras literarias (3 puntos)",
      titleArm: "Գտի՛ր հետևյալ նախադասությունների գրական արտահայտչամիջոցները։",
      items: [
        {
          num: "1.",
          es: "El sol sonreía desde el cielo.",
          arm: "Արևը ժպտում էր երկնքից։",
          aEs: "Personificación. Se atribuye al sol una acción humana.",
          aArm: "Անձնավորում։ Արևին վերագրվում է մարդկային գործողություն։"
        },
        {
          num: "2.",
          es: "Tus ojos son dos estrellas.",
          arm: "Քո աչքերը երկու աստղ են։",
          aEs: "Metáfora. Se identifican los ojos con las estrellas.",
          aArm: "Փոխաբերություն։ Աչքերը նույնացվում են աստղերի հետ։"
        },
        {
          num: "3.",
          es: "Te he esperado mil años.",
          arm: "Ես քեզ հազար տարի եմ սպասել։",
          aEs: "Hipérbole. Se exagera el tiempo de espera.",
          aArm: "Չափազանցություն։ Սպասելու ժամանակը չափազանցվում է։"
        },
        {
          num: "4.",
          es: "Y canta, y ríe, y baila, y sueña.",
          arm: "Եվ երգում է, և ծիծաղում է, և պարում է, և երազում է։",
          aEs: "Polisíndeton. Se repite innecesariamente la conjunción «y».",
          aArm: "Բազմաշաղկապություն։ «Եվ» շաղկապը բազմիցս կրկնվում է։"
        },
        {
          num: "5.",
          es: "Cuanto más aprendo, menos sé.",
          arm: "Որքան շատ եմ սովորում, այնքան քիչ գիտեմ։",
          aEs: "Paradoja. Se presenta una contradicción aparente que encierra una verdad.",
          aArm: "Պարադոքս։ Ներկայացվում է թվացյալ հակասություն, որի մեջ ճշմարտություն կա։"
        },
        {
          num: "6.",
          es: "Del jardín las flores recogió María.",
          arm: "Այգուց ծաղիկները հավաքեց Մարիան։",
          aEs: "Hipérbaton. Se altera el orden habitual de las palabras. Orden habitual: María recogió las flores del jardín.",
          aArm: "Շարադասության շրջում։ Փոխվում է բառերի սովորական դասավորությունը։ Սովորական շարադասություն՝ María recogió las flores del jardín."
        }
      ]
    }
  },
  {
    id: "examen-2",
    label: "EXAMEN 2 — Texto más largo",
    genreTag: "Narrativa · Vocabulario + 6 preguntas",
    titleEs: "El tesoro de los recuerdos",
    titleArm: "Հիշողությունների գանձը",
    textFormat: "prose",
    paragraphs: [
      {
        es: "Aquella tarde de noviembre, mientras la lluvia golpeaba suavemente los cristales, decidí subir al desván de la casa de mis abuelos. Siempre había sentido curiosidad por aquel lugar, donde el paso del tiempo parecía haberse detenido.",
        arm: "Նոյեմբերյան այդ կեսօրին, երբ անձրևը մեղմորեն հարվածում էր պատուհանների ապակիներին, որոշեցի բարձրանալ տատիկիս ու պապիկիս տան ձեղնահարկը։ Այդ վայրը միշտ հետաքրքրել էր ինձ, քանի որ այնտեղ ժամանակը կարծես կանգ էր առել։"
      },
      {
        es: "Entre muebles antiguos y cajas cubiertas de polvo, encontré un pequeño álbum de fotografías. Al abrirlo, descubrí imágenes de mi madre cuando era niña, de mis abuelos durante su juventud y de familiares cuyos nombres apenas conocía.",
        arm: "Հին կահույքի և փոշով պատված տուփերի միջև գտա լուսանկարների մի փոքրիկ ալբոմ։ Բացելով այն՝ տեսա մորս մանկության, տատիկիս ու պապիկիս երիտասարդության և այնպիսի հարազատների լուսանկարներ, որոնց անունները գրեթե չգիտեի։"
      },
      {
        es: "Mi abuela, al escuchar mis pasos, subió lentamente las escaleras. Cuando vio el álbum entre mis manos, sus ojos se llenaron de primavera. Se sentó a mi lado y comenzó a relatar acontecimientos que habían marcado su vida.",
        arm: "Տատիկս, լսելով իմ քայլերը, դանդաղ բարձրացավ աստիճաններով։ Երբ տեսավ ալբոմն իմ ձեռքերում, նրա աչքերը լցվեցին գարնանով։ Նա նստեց կողքիս և սկսեց պատմել իր կյանքում կարևոր նշանակություն ունեցած իրադարձությունների մասին։",
        underlines: ["sus ojos se llenaron de primavera"]
      },
      {
        es: "Me habló de los veranos que pasaba junto al mar, de las dificultades que había superado y de las amistades que conservaba a pesar de la distancia. Mientras la escuchaba, comprendí que detrás de cada fotografía se escondía una historia que merecía ser recordada.",
        arm: "Նա պատմեց ծովի մոտ անցկացրած ամառների, հաղթահարած դժվարությունների և այն ընկերությունների մասին, որոնք պահպանել էր՝ չնայած հեռավորությանը։ Լսելով նրան՝ հասկացա, որ յուրաքանչյուր լուսանկարի հետևում թաքնված էր մի պատմություն, որն արժանի էր հիշվելու։"
      },
      {
        es: "Hasta entonces, había creído que los tesoros eran objetos de extraordinario valor. Sin embargo, aquella tarde descubrí que los recuerdos eran las verdaderas joyas de nuestra familia.",
        arm: "Մինչ այդ կարծում էի, որ գանձերն արտասովոր արժեք ունեցող առարկաներ են։ Սակայն այդ օրը բացահայտեցի, որ հիշողություններն էին մեր ընտանիքի իսկական գոհարները։",
        underlines: ["los recuerdos eran las verdaderas joyas de nuestra familia"]
      },
      {
        es: "Antes de bajar, prometí a mi abuela que escribiría todas aquellas historias para que las futuras generaciones pudieran conocerlas. Ella sonrió y me abrazó con ternura.",
        arm: "Ներքև իջնելուց առաջ խոստացա տատիկիս, որ կգրեմ այդ բոլոր պատմությունները, որպեսզի ապագա սերունդները նույնպես կարողանան ծանոթանալ դրանց։ Նա ժպտաց և քնքշորեն գրկեց ինձ։"
      },
      {
        es: "Desde aquel día, cada vez que visito a mis abuelos, les pido que me cuenten alguna historia. He aprendido que escuchar a quienes nos precedieron es también una manera de comprender quiénes somos.",
        arm: "Այդ օրվանից ամեն անգամ, երբ այցելում եմ տատիկիս ու պապիկիս, խնդրում եմ նրանց որևէ պատմություն պատմել։ Հասկացել եմ, որ նախորդ սերունդներին լսելը նաև միջոց է հասկանալու, թե ովքեր ենք մենք։"
      }
    ],
    vocabulary: [
      { es: "El desván", arm: "Ձեղնահարկ" },
      { es: "La curiosidad", arm: "Հետաքրքրասիրություն" },
      { es: "Cubierto de polvo", arm: "Փոշով պատված" },
      { es: "Apenas", arm: "Գրեթե ոչ" },
      { es: "Relatar", arm: "Պատմել" },
      { es: "El acontecimiento", arm: "Իրադարձություն" },
      { es: "Superar las dificultades", arm: "Հաղթահարել դժվարությունները" },
      { es: "A pesar de", arm: "Չնայած" },
      { es: "El tesoro", arm: "Գանձ" },
      { es: "La joya", arm: "Գոհար" },
      { es: "La ternura", arm: "Քնքշություն" },
      { es: "Las futuras generaciones", arm: "Ապագա սերունդներ" },
      { es: "Preceder", arm: "Նախորդել" }
    ],
    questionsTitleEs: "Preguntas y respuestas",
    questionsTitleArm: "Հարցեր և պատասխաններ",
    questions: [
      {
        letter: "A)",
        qEs: "Resume el texto.",
        qArm: "Համառոտ շարադրի՛ր տեքստը։",
        aEs: "El narrador encuentra un álbum de fotografías en casa de sus abuelos. Su abuela le cuenta historias de su pasado y él comprende la importancia de conservar los recuerdos familiares. Por eso, decide escribirlos para las futuras generaciones.",
        aArm: "Պատմողը տատիկի և պապիկի տանը լուսանկարների ալբոմ է գտնում։ Տատիկը պատմում է իր անցյալի մասին, և պատմողը հասկանում է ընտանեկան հիշողությունները պահպանելու կարևորությունը։ Այդ պատճառով որոշում է գրի առնել դրանք ապագա սերունդների համար։"
      },
      {
        letter: "B)",
        qEs: "¿Pertenece a la literatura culta o popular? Justifica tu respuesta.",
        qArm: "Այն պատկանում է հեղինակայի՞ն, թե՞ ժողովրդական գրականությանը։ Հիմնավորի՛ր։",
        aEs: "Pertenece a la literatura culta porque es una creación individual escrita, presenta un lenguaje elaborado y utiliza recursos retóricos.",
        aArm: "Այն պատկանում է հեղինակային գրականությանը, քանի որ անհատական գրավոր ստեղծագործություն է, ունի մշակված լեզու և գրական արտահայտչամիջոցներ։"
      },
      {
        letter: "C)",
        qEs: "Explica las expresiones subrayadas.",
        qArm: "Բացատրի՛ր ընդգծված արտահայտությունները։",
        subItems: [
          {
            promptEs: "«Sus ojos se llenaron de primavera».",
            promptArm: "Նրա աչքերը լցվեցին գարնանով։",
            aEs: "La abuela sintió alegría e ilusión al recordar su juventud.",
            aArm: "Տատիկը ուրախություն և ոգևորություն զգաց՝ հիշելով իր երիտասարդությունը։"
          },
          {
            promptEs: "«Los recuerdos eran las verdaderas joyas de nuestra familia».",
            promptArm: "Հիշողությունները մեր ընտանիքի իսկական գոհարներն էին։",
            aEs: "Los recuerdos familiares eran más importantes y valiosos que los objetos materiales.",
            aArm: "Ընտանեկան հիշողություններն ավելի կարևոր և արժեքավոր էին, քան նյութական առարկաները։"
          }
        ]
      },
      {
        letter: "D)",
        qEs: "¿Qué figuras literarias aparecen en las expresiones anteriores?",
        qArm: "Ի՞նչ գրական արտահայտչամիջոցներ են օգտագործված նախորդ արտահայտություններում։",
        aEs: "Ambas expresiones son metáforas. En la primera, la primavera representa la alegría; en la segunda, las joyas representan el valor de los recuerdos.",
        aArm: "Երկու արտահայտություններն էլ փոխաբերություններ են։ Առաջինում գարունը խորհրդանշում է ուրախությունը, իսկ երկրորդում գոհարները՝ հիշողությունների արժեքը։"
      },
      {
        letter: "E)",
        qEs: "¿A qué género literario pertenece el texto?",
        qArm: "Ո՞ր գրական ժանրին է պատկանում տեքստը։",
        aEs: "Pertenece al género narrativo porque está escrito en prosa, presenta personajes, cuenta acontecimientos y tiene un narrador en primera persona. Ejemplo: «Decidí subir al desván».",
        aArm: "Այն պատկանում է պատմողական ժանրին, քանի որ գրված է արձակով, ունի կերպարներ, ներկայացնում է իրադարձություններ և ունի առաջին դեմքով պատմող։ Օրինակ՝ «Որոշեցի բարձրանալ ձեղնահարկը»։"
      },
      {
        letter: "F)",
        qEs: "¿Tiene lenguaje literario? Justifica tu respuesta.",
        qArm: "Տեքստն ունի՞ գրական լեզու։ Հիմնավորի՛ր։",
        aEs: "Sí, porque emplea un vocabulario cuidado, descripciones, expresiones en sentido figurado y recursos literarios para transmitir emociones al lector.",
        aArm: "Այո՛, քանի որ օգտագործվում են մշակված բառապաշար, նկարագրություններ, փոխաբերական իմաստով արտահայտություններ և գրական միջոցներ՝ ընթերցողին զգացմունքներ փոխանցելու համար։"
      }
    ]
  },
  {
    id: "examen-narrativo",
    label: "EXAMEN 1. Género narrativo",
    genreTag: "Narrativa · 6 preguntas (A–F)",
    titleEs: "Una promesa inolvidable",
    titleArm: "Անմոռանալի խոստում",
    textFormat: "prose",
    paragraphs: [
      {
        es: "Recuerdo con especial cariño aquel domingo en el que mi hermano y yo acompañamos a nuestro padre al parque. Allí encontramos a un anciano que intentaba recoger unas hojas que el viento había dispersado.",
        arm: "Առանձնահատուկ ջերմությամբ եմ հիշում այն կիրակին, երբ եղբայրս ու ես հայրիկի հետ գնացինք այգի։ Այնտեղ հանդիպեցինք մի տարեց տղամարդու, որը փորձում էր հավաքել քամուց ցրված տերևները։"
      },
      {
        es: "Sin pensarlo demasiado, nos acercamos para ayudarlo. Mientras recogíamos las hojas, el anciano nos contó que aquel parque había sido el escenario de muchos momentos felices de su infancia.",
        arm: "Առանց երկար մտածելու մոտեցանք նրան օգնելու։ Մինչ հավաքում էինք տերևները, տարեց տղամարդը պատմեց, որ այդ այգում էր անցկացրել իր մանկության բազմաթիվ երջանիկ պահերը։"
      },
      {
        es: "Al escuchar sus palabras, comprendimos que cada rincón del parque guardaba un recuerdo. Antes de marcharnos, le prometimos que regresaríamos el domingo siguiente para ayudarlo a cuidar las plantas.",
        arm: "Լսելով նրա խոսքերը՝ հասկացանք, որ այգու յուրաքանչյուր անկյուն մի հիշողություն էր պահպանում։ Հեռանալուց առաջ խոստացանք հաջորդ կիրակի վերադառնալ և օգնել նրան խնամել բույսերը։",
        underlines: ["cada rincón del parque guardaba un recuerdo"]
      },
      {
        es: "Su sonrisa fue el mejor regalo de aquella mañana. Desde entonces, nuestras visitas al parque se convirtieron en una pequeña tradición familiar.",
        arm: "Նրա ժպիտն այդ առավոտվա լավագույն նվերն էր։ Այդ օրվանից մեր այցելություններն այգի դարձան փոքրիկ ընտանեկան ավանդույթ։",
        underlines: ["Su sonrisa fue el mejor regalo de aquella mañana"]
      }
    ],
    questionsTitleEs: "Preguntas del examen",
    questionsTitleArm: "Քննության հարցեր",
    questions: [
      {
        letter: "A)",
        points: "1 punto",
        qEs: "Resume el texto.",
        qArm: "Համառոտ շարադրի՛ր տեքստը։",
        aEs: "El narrador, su hermano y su padre van al parque y ayudan a un anciano a recoger hojas. El hombre les cuenta recuerdos de su infancia y los niños le prometen volver cada domingo para ayudarlo a cuidar las plantas, creando una bonita tradición familiar.",
        aArm: "Պատմողը, նրա եղբայրը և հայրը գնում են այգի և օգնում մի տարեց տղամարդու հավաքել տերևները։ Տղամարդը պատմում է իր մանկության հիշողությունների մասին, իսկ երեխաները խոստանում են ամեն կիրակի վերադառնալ և օգնել նրան խնամել բույսերը՝ ստեղծելով գեղեցիկ ընտանեկան ավանդույթ։"
      },
      {
        letter: "B)",
        points: "1 punto",
        qEs: "Justifica si pertenece a la literatura culta o popular.",
        qArm: "Հիմնավորի՛ր՝ պատկանում է հեղինակային, թե ժողովրդական գրականությանը։",
        aEs: "Pertenece a la literatura culta porque es un texto de creación individual elaborado por escrito, con un vocabulario cuidado y figuras literarias. No procede de la tradición oral.",
        aArm: "Պատկանում է հեղինակային գրականությանը, քանի որ անհատական գրավոր ստեղծագործություն է՝ մշակված բառապաշարով և գրական արտահայտչամիջոցներով։ Այն բանավոր ավանդույթից չի բխում։"
      },
      {
        letter: "C)",
        points: "1 punto",
        qEs: "Explica con tus palabras las dos expresiones subrayadas.",
        qArm: "Սեփական բառերով բացատրի՛ր ընդգծված երկու արտահայտությունները։",
        subItems: [
          {
            promptEs: "1. Cada rincón del parque guardaba un recuerdo.",
            promptArm: "Այգու յուրաքանչյուր անկյուն մի հիշողություն էր պահպանում։",
            aEs: "Cada lugar del parque estaba relacionado con vivencias especiales del pasado del anciano.",
            aArm: "Այգու յուրաքանչյուր վայր կապված էր տարեց տղամարդու անցյալի յուրահատուկ հիշողությունների հետ։"
          },
          {
            promptEs: "2. Su sonrisa fue el mejor regalo de aquella mañana.",
            promptArm: "Նրա ժպիտն այդ առավոտվա լավագույն նվերն էր։",
            aEs: "Ver feliz y agradecido al anciano fue la mayor recompensa y alegría para los niños.",
            aArm: "Տարեց տղամարդու ուրախությունն ու երախտագիտությունը տեսնելը երեխաների համար ամենամեծ պարգևն ու ուրախությունն էր։"
          }
        ]
      },
      {
        letter: "D)",
        points: "1 punto",
        qEs: "¿Qué figuras literarias aparecen en las expresiones subrayadas? Justifica tu respuesta.",
        qArm: "Ի՞նչ գրական արտահայտչամիջոցներ կան ընդգծված արտահայտություններում։ Հիմնավորի՛ր։",
        aItems: [
          {
            es: "«Cada rincón del parque guardaba un recuerdo» es una personificación, porque se atribuye a un lugar la acción humana de guardar recuerdos.",
            arm: "«Այգու յուրաքանչյուր անկյուն մի հիշողություն էր պահպանում» արտահայտությունը անձնավորում է, քանի որ վայրին վերագրվում է հիշողություն պահպանելու մարդկային գործողություն։"
          },
          {
            es: "«Su sonrisa fue el mejor regalo de aquella mañana» es una metáfora (A es B), porque se identifica la sonrisa con un regalo.",
            arm: "«Նրա ժպիտն այդ առավոտվա լավագույն նվերն էր» արտահայտությունը փոխաբերություն է (A es B), քանի որ ժպիտը նույնացվում է նվերի հետ։"
          }
        ]
      },
      {
        letter: "E)",
        points: "1 punto",
        qEs: "¿A qué género literario pertenece el texto? Justifica con ejemplos.",
        qArm: "Ո՞ր գրական ժանրին է պատկանում տեքստը։ Հիմնավորի՛ր օրինակներով։",
        aEs: "Pertenece al género narrativo porque está escrito en prosa, tiene un narrador en primera persona, personajes y acontecimientos. Por ejemplo: «Recuerdo con especial cariño aquel domingo en el que mi hermano y yo acompañamos a nuestro padre al parque».",
        aArm: "Պատկանում է պատմողական ժանրին, քանի որ գրված է արձակով, ունի առաջին դեմքով պատմող, կերպարներ և իրադարձություններ։ Օրինակ՝ «Առանձնահատուկ ջերմությամբ եմ հիշում այն կիրակին...»։"
      },
      {
        letter: "F)",
        points: "1 punto",
        qEs: "¿Dirías que tiene lenguaje literario? Justifica.",
        qArm: "Կասեի՞ր, որ այն ունի գրական լեզու։ Հիմնավորի՛ր։",
        aEs: "Sí, porque emplea un lenguaje cuidado y emotivo, expresiones en sentido figurado y figuras literarias como la personificación y la metáfora para emocionar al lector.",
        aArm: "Այո՛, քանի որ օգտագործվում է մշակված և զգացմունքային լեզու, փոխաբերական արտահայտություններ և գրական արտահայտչամիջոցներ, ինչպիսիք են անձնավորումն ու փոխաբերությունը։"
      }
    ]
  },
  {
    id: "examen-lirico",
    label: "EXAMEN 2. Género lírico",
    genreTag: "Lírica · 6 preguntas (A–F)",
    titleEs: "La voz de la primavera",
    titleArm: "Գարնան ձայնը",
    textFormat: "poem",
    paragraphs: [
      {
        es: "El sol despierta en el cielo,\nla brisa canta en el mar,\nlas flores abren sus brazos\ny el campo vuelve a soñar.",
        arm: "Արևն արթնանում է երկնքում,\nԶեփյուռը երգում է ծովում,\nԾաղիկները բացում են իրենց թևերը,\nԵվ դաշտը կրկին երազում է։"
      },
      {
        es: "Tus palabras son estrellas\nque iluminan mi sendero,\ny tu sonrisa es la llave\nde un mundo dulce y sincero.",
        arm: "Քո խոսքերն աստղեր են,\nՈր լուսավորում են իմ արահետը,\nԻսկ քո ժպիտը բանալին է\nՄի քաղցր ու անկեղծ աշխարհի։"
      }
    ],
    questionsTitleEs: "Preguntas del poema",
    questionsTitleArm: "Բանաստեղծության հարցեր",
    questions: [
      {
        letter: "A)",
        qEs: "Resume el contenido del poema.",
        qArm: "Համառոտ ներկայացրո՛ւ բանաստեղծության բովանդակությունը։",
        aEs: "El poema describe una naturaleza llena de vida y expresa la alegría y el cariño que la voz poética siente hacia otra persona.",
        aArm: "Բանաստեղծությունը նկարագրում է կյանքով լի բնությունը և արտահայտում այն ուրախությունն ու ջերմությունը, որ բանաստեղծական ձայնը զգում է մեկ ուրիշ մարդու նկատմամբ։"
      },
      {
        letter: "B)",
        qEs: "¿Cuál es el tema principal?",
        qArm: "Ո՞րն է հիմնական թեման։",
        aEs: "La alegría, el cariño y la belleza de la naturaleza.",
        aArm: "Ուրախությունը, ջերմությունը և բնության գեղեցկությունը։"
      },
      {
        letter: "C)",
        qEs: "¿Qué género literario es? Justifica.",
        qArm: "Ո՞ր գրական ժանրն է։ Հիմնավորի՛ր։",
        aEs: "Es lírico porque expresa sentimientos, está escrito en verso y utiliza un lenguaje poético.",
        aArm: "Քնարական է, քանի որ արտահայտում է զգացմունքներ, գրված է չափածո և օգտագործում է բանաստեղծական լեզու։"
      },
      {
        letter: "D)",
        qEs: "¿Qué figura literaria aparece en «La brisa canta en el mar»?",
        qArm: "Ի՞նչ գրական արտահայտչամիջոց կա «Զեփյուռը երգում է ծովում» արտահայտության մեջ։",
        aEs: "Personificación, porque la brisa realiza una acción humana: cantar.",
        aArm: "Անձնավորում, քանի որ զեփյուռը կատարում է մարդկային գործողություն՝ երգում է։"
      },
      {
        letter: "E)",
        qEs: "¿Qué figura literaria aparece en «Tus palabras son estrellas»?",
        qArm: "Ի՞նչ գրական արտահայտչամիջոց կա «Քո խոսքերն աստղեր են» արտահայտության մեջ։",
        aEs: "Metáfora, porque se identifican las palabras con las estrellas.",
        aArm: "Փոխաբերություն, քանի որ խոսքերը նույնացվում են աստղերի հետ։"
      },
      {
        letter: "F)",
        qEs: "¿Cuántos versos y estrofas tiene el poema?",
        qArm: "Քանի՞ տող և քանի՞ տուն ունի բանաստեղծությունը։",
        aEs: "Tiene ocho versos distribuidos en dos estrofas de cuatro versos cada una.",
        aArm: "Այն ունի ութ բանաստեղծական տող, որոնք բաժանված են երկու քառատող տների։"
      }
    ],
    footerNote: {
      es: "Verso: cada línea de un poema. Estrofa: conjunto de versos.",
      arm: "Verso — բանաստեղծական տող. Estrofa — բանաստեղծական տուն։"
    }
  },
  {
    id: "examen-teatral",
    label: "EXAMEN 3. Género teatral",
    genreTag: "Teatro · 5 preguntas (A–E)",
    titleEs: "Una sorpresa para mamá",
    titleArm: "Անակնկալ մայրիկի համար",
    textFormat: "theater",
    paragraphs: [
      {
        es: "(Lucía y Pablo están en el salón. Sobre la mesa hay varias fotografías y una caja de colores).",
        arm: "(Լուսիան և Պաբլոն հյուրասենյակում են։ Սեղանի վրա մի քանի լուսանկար և գունավոր մատիտների տուփ կա։)",
        isStageDirection: true
      },
      {
        speakerEs: "Lucía:",
        es: "¿Has pensado qué podemos regalarle a mamá?",
        arm: "Լուսիա․ Մտածե՞լ ես՝ ինչ կարող ենք նվիրել մայրիկին։"
      },
      {
        speakerEs: "Pablo:",
        es: "Quería comprarle algo especial, pero no tengo suficiente dinero.",
        arm: "Պաբլո․ Ուզում էի յուրահատուկ բան գնել նրա համար, բայց բավարար գումար չունեմ։"
      },
      {
        speakerEs: "Lucía:",
        es: "No necesitamos gastar mucho. Podemos preparar un álbum con nuestros recuerdos.",
        arm: "Լուսիա․ Պետք չէ շատ ծախսել։ Կարող ենք մեր հիշողություններով ալբոմ պատրաստել։"
      },
      {
        speakerEs: "Pablo:",
        es: "¡Qué buena idea! Cada fotografía será una pequeña ventana al pasado.",
        arm: "Պաբլո․ Ի՜նչ լավ գաղափար է։ Յուրաքանչյուր լուսանկար դեպի անցյալ բացվող փոքրիկ պատուհան կլինի։",
        underlines: ["Cada fotografía será una pequeña ventana al pasado"]
      },
      {
        speakerEs: "Lucía:",
        es: "También podemos escribirle una carta.",
        arm: "Լուսիա․ Կարող ենք նաև նամակ գրել նրան։"
      },
      {
        speakerEs: "Pablo:",
        es: "(Sonriendo). Seguro que le encantará.",
        arm: "Պաբլո․ (Ժպտալով)։ Համոզված եմ՝ նրան շատ դուր կգա։"
      },
      {
        es: "(Los dos hermanos comienzan a preparar el regalo mientras escuchan música).",
        arm: "(Երկու քույր ու եղբայր սկսում են պատրաստել նվերը՝ երաժշտություն լսելով։)",
        isStageDirection: true
      }
    ],
    questionsTitleEs: "Preguntas del texto teatral",
    questionsTitleArm: "Դրամատիկական տեքստի հարցեր",
    questions: [
      {
        letter: "A)",
        qEs: "Resume el texto.",
        qArm: "Համառոտ շարադրի՛ր տեքստը։",
        aEs: "Lucía y Pablo quieren preparar un regalo para su madre. Como no disponen de mucho dinero, deciden crear un álbum de recuerdos y escribirle una carta.",
        aArm: "Լուսիան և Պաբլոն ցանկանում են նվեր պատրաստել մայրիկի համար։ Քանի որ շատ գումար չունեն, որոշում են հիշողությունների ալբոմ պատրաստել և նամակ գրել նրան։"
      },
      {
        letter: "B)",
        qEs: "¿A qué género literario pertenece?",
        qArm: "Ո՞ր գրական ժանրին է պատկանում։",
        aEs: "Pertenece al género teatral porque está formado por diálogos y acotaciones, y puede representarse en un escenario.",
        aArm: "Պատկանում է դրամատիկական ժանրին, քանի որ կազմված է երկխոսություններից և բեմական ցուցումներից ու կարող է ներկայացվել բեմում։"
      },
      {
        letter: "C)",
        qEs: "¿Quiénes son los personajes?",
        qArm: "Ովքե՞ր են կերպարները։",
        aEs: "Lucía y Pablo.",
        aArm: "Լուսիան և Պաբլոն։"
      },
      {
        letter: "D)",
        qEs: "¿Hay un narrador?",
        qArm: "Կա՞ պատմող։",
        aEs: "No. La historia se desarrolla mediante los diálogos y las acciones de los personajes.",
        aArm: "Ո՛չ։ Պատմությունը զարգանում է կերպարների երկխոսությունների և գործողությունների միջոցով։"
      },
      {
        letter: "E)",
        qEs: "¿Qué son las acotaciones? Busca un ejemplo.",
        qArm: "Ի՞նչ են բեմական ցուցումները։ Գտի՛ր օրինակ։",
        aEs: "Son indicaciones que explican cómo actúan los personajes o cómo es el escenario. Ejemplo: «(Sonriendo)».",
        aArm: "Դրանք ցուցումներ են, որոնք բացատրում են, թե ինչպես են գործում կերպարները կամ ինչպիսին է բեմը։ Օրինակ՝ «(Ժպտալով)»։"
      },
      {
        letter: "F)",
        qEs: "¿Qué significa «Cada fotografía será una pequeña ventana al pasado»? ¿Qué figura literaria es?",
        qArm: "Ի՞նչ է նշանակում «Յուրաքանչյուր լուսանկար դեպի անցյալ բացվող փոքրիկ պատուհան կլինի»։ Ի՞նչ գրական արտահայտչամիջոց է։",
        aEs: "Significa que las fotografías permiten recordar momentos anteriores. Es una metáfora porque identifica las fotografías con ventanas que permiten acceder al pasado.",
        aArm: "Նշանակում է, որ լուսանկարները թույլ են տալիս հիշել անցյալի պահերը։ Փոխաբերություն է, քանի որ լուսանկարները նույնացվում են դեպի անցյալ բացվող պատուհանների հետ։"
      }
    ]
  },
  {
    id: "examen-escrito",
    label: "10. Examen escrito",
    genreTag: "Examen escrito · 7 preguntas (A–G)",
    titleEs: "El jardín de los sueños",
    titleArm: "Երազանքների այգին",
    textFormat: "prose",
    paragraphs: [
      {
        es: "Durante muchos años, el jardín de nuestra escuela había permanecido olvidado. Una mañana, nuestra profesora propuso que lo convirtiéramos en un lugar donde todos pudiéramos disfrutar de la naturaleza.",
        arm: "Երկար տարիներ մեր դպրոցի այգին մոռացված էր մնացել։ Մի առավոտ մեր ուսուցչուհին առաջարկեց այն վերածել մի վայրի, որտեղ բոլորս կկարողանայինք վայելել բնությունը։"
      },
      {
        es: "Al principio, algunos compañeros dudaron de que fuéramos capaces de conseguirlo. Sin embargo, poco a poco, comenzamos a trabajar juntos. Plantamos árboles, recogimos las hojas y llenamos de flores los rincones vacíos.",
        arm: "Սկզբում որոշ դասընկերներ կասկածում էին, որ կկարողանանք հասնել նպատակին։ Սակայն աստիճանաբար սկսեցինք միասին աշխատել։ Ծառեր տնկեցինք, տերևները հավաքեցինք և դատարկ անկյունները ծաղիկներով լցրինք։"
      },
      {
        es: "Con la llegada de la primavera, el jardín despertó de su largo sueño. Las flores llenaron de colores aquel espacio y los alumnos comenzaron a pasar allí sus descansos.",
        arm: "Գարնան գալուստով այգին արթնացավ իր երկար քնից։ Ծաղիկներն այդ տարածքը գույներով լցրին, և աշակերտները սկսեցին այնտեղ անցկացնել իրենց դասամիջոցները։",
        underlines: ["el jardín despertó de su largo sueño"]
      },
      {
        es: "Nuestra profesora nos explicó que la unión era la llave del éxito. Entonces comprendimos que, cuando las personas colaboran, pueden transformar incluso los lugares más olvidados.",
        arm: "Մեր ուսուցչուհին բացատրեց, որ միասնությունը հաջողության բանալին է։ Այդ ժամանակ հասկացանք, որ երբ մարդիկ համագործակցում են, կարող են վերափոխել նույնիսկ ամենամոռացված վայրերը։",
        underlines: ["la unión era la llave del éxito"]
      }
    ],
    questionsTitleEs: "Preguntas y respuestas",
    questionsTitleArm: "Հարցեր և պատասխաններ",
    questions: [
      {
        letter: "A)",
        qEs: "Resume el texto.",
        qArm: "Համառոտ շարադրի՛ր տեքստը։",
        aEs: "Los alumnos de una escuela deciden recuperar un jardín abandonado con la ayuda de su profesora. Gracias al trabajo en equipo, consiguen transformarlo en un lugar agradable y comprenden la importancia de la colaboración.",
        aArm: "Դպրոցի աշակերտներն իրենց ուսուցչուհու օգնությամբ որոշում են վերականգնել լքված այգին։ Թիմային աշխատանքի շնորհիվ այն վերածում են հաճելի վայրի և հասկանում համագործակցության կարևորությունը։"
      },
      {
        letter: "B)",
        qEs: "¿Cuál es el tema principal?",
        qArm: "Ո՞րն է հիմնական թեման։",
        aEs: "La importancia del trabajo en equipo y la colaboración.",
        aArm: "Թիմային աշխատանքի և համագործակցության կարևորությունը։"
      },
      {
        letter: "C)",
        qEs: "¿Pertenece a la literatura culta o popular? Justifica.",
        qArm: "Պատկանում է հեղինակայի՞ն, թե՞ ժողովրդական գրականությանը։ Հիմնավորի՛ր։",
        aEs: "Pertenece al modelo de la literatura culta porque es una creación individual escrita que utiliza un lenguaje elaborado y figuras literarias.",
        aArm: "Այն համապատասխանում է հեղինակային գրականության տեսակին, քանի որ անհատական գրավոր ստեղծագործություն է, որն օգտագործում է մշակված լեզու և գրական արտահայտչամիջոցներ։"
      },
      {
        letter: "D)",
        qEs: "Explica las expresiones subrayadas.",
        qArm: "Բացատրի՛ր ընդգծված արտահայտությունները։",
        subItems: [
          {
            promptEs: "El jardín despertó de su largo sueño.",
            promptArm: "Այգին արթնացավ իր երկար քնից։",
            aEs: "El jardín recuperó su belleza y volvió a llenarse de vida.",
            aArm: "Այգին վերականգնեց իր գեղեցկությունը և կրկին կյանքով լցվեց։"
          },
          {
            promptEs: "La unión era la llave del éxito.",
            promptArm: "Միասնությունը հաջողության բանալին է։",
            aEs: "La colaboración permitió a los alumnos conseguir su objetivo.",
            aArm: "Համագործակցությունը թույլ տվեց աշակերտներին հասնել իրենց նպատակին։"
          }
        ]
      },
      {
        letter: "E)",
        qEs: "Identifica las figuras literarias.",
        qArm: "Որոշի՛ր գրական արտահայտչամիջոցները։",
        aEs: "La primera expresión es una personificación porque se atribuye al jardín la capacidad de despertarse. La segunda es una metáfora porque se identifica la unión con una llave que permite alcanzar el éxito.",
        aArm: "Առաջինը անձնավորում է, քանի որ այգուն վերագրվում է արթնանալու կարողություն։ Երկրորդը փոխաբերություն է, քանի որ միասնությունը նույնացվում է հաջողության հասնելու հնարավորություն տվող բանալու հետ։"
      },
      {
        letter: "F)",
        qEs: "¿A qué género pertenece? Justifica con un ejemplo.",
        qArm: "Ո՞ր ժանրին է պատկանում։ Հիմնավորի՛ր օրինակով։",
        aEs: "Pertenece al género narrativo porque un narrador en primera persona del plural cuenta una historia en la que participan varios personajes. Por ejemplo: «Comenzamos a trabajar juntos».",
        aArm: "Պատկանում է պատմողական ժանրին, քանի որ առաջին դեմքի հոգնակի թվով պատմողը ներկայացնում է մի պատմություն, որին մասնակցում են մի քանի կերպարներ։ Օրինակ՝ «Սկսեցինք միասին աշխատել»։"
      },
      {
        letter: "G)",
        qEs: "¿Tiene lenguaje literario? Justifica.",
        qArm: "Ունի՞ գրական լեզու։ Հիմնավորի՛ր։",
        aEs: "Sí, porque utiliza expresiones en sentido figurado, un lenguaje cuidado y recursos literarios como la personificación y la metáfora.",
        aArm: "Այո՛, քանի որ օգտագործվում են փոխաբերական իմաստ ունեցող արտահայտություններ, մշակված լեզու և գրական արտահայտչամիջոցներ, ինչպիսիք են անձնավորումն ու փոխաբերությունը։"
      }
    ]
  }
];

// PART: Resumen paso a paso, Quick guide, Ejemplo práctico, Géneros literarios
export const RESUMEN_AND_GENRES = {
  quickGuide: {
    titleEs: "5. Cómo hacer un resumen correctamente",
    titleArm: "Ինչպե՞ս ճիշտ գրել տեքստի համառոտ շարադրանքը։",
    steps: [
      { num: "1", es: "¿Quién?", arm: "Ո՞վ", descEs: "Identifica al personaje principal.", descArm: "Գտի՛ր գլխավոր հերոսին։" },
      { num: "2", es: "¿Qué sucede?", arm: "Ի՞նչ է տեղի ունենում", descEs: "Identifica los acontecimientos principales.", descArm: "Առանձնացրո՛ւ հիմնական իրադարձությունները։" },
      { num: "3", es: "¿Cómo termina?", arm: "Ինչպե՞ս է ավարտվում", descEs: "Explica el desenlace o la enseñanza.", descArm: "Բացատրի՛ր ավարտը կամ դասը։" },
      { num: "4", es: "Escribe con tus palabras.", arm: "Գրի՛ր սեփական բառերով։", descEs: "Utiliza unas pocas frases y elimina los detalles secundarios.", descArm: "Օգտագործի՛ր մի քանի նախադասություն և հեռացրո՛ւ երկրորդական մանրամասները։" }
    ],
    usefulExpressions: [
      { es: "El texto trata de…", arm: "Տեքստը պատմում է … մասին։" },
      { es: "El protagonista…", arm: "Գլխավոր հերոսը…" },
      { es: "Al principio…", arm: "Սկզբում…" },
      { es: "A continuación…", arm: "Այնուհետև…" },
      { es: "Finalmente…", arm: "Վերջում…" },
      { es: "El tema principal es…", arm: "Հիմնական թեման է…" },
      { es: "Pertenece al género narrativo porque…", arm: "Պատկանում է պատմողական ժանրին, քանի որ…" },
      { es: "El autor utiliza una metáfora…", arm: "Հեղինակն օգտագործում է փոխաբերություն…" },
      { es: "Esta expresión significa que…", arm: "Այս արտահայտությունը նշանակում է, որ…" },
      { es: "Se atribuyen cualidades humanas a…", arm: "Մարդկային հատկանիշներ են վերագրվում…" },
      { es: "Se altera el orden habitual de las palabras.", arm: "Փոխվում է բառերի սովորական դասավորությունը։" },
      { es: "Se exagera la realidad.", arm: "Իրականությունը չափազանցվում է։" }
    ],
    importantRule: {
      titleEs: "Regla importante",
      titleArm: "Կարևոր կանոն",
      es: "El resumen debe ser breve, objetivo, escrito con tus propias palabras y sin opiniones personales. Es recomendable utilizar el presente, aunque el texto original esté escrito en pasado.",
      arm: "Համառոտ շարադրանքը պետք է լինի կարճ, օբյեկտիվ, սեփական բառերով և առանց անձնական կարծիքի։ Խորհուրդ է տրվում օգտագործել ներկա ժամանակը, նույնիսկ եթե բնօրինակ տեքստը գրված է անցյալ ժամանակով։"
    }
  },

  stepByStep: {
    titleEs: "1. ¿Cómo hacer un resumen paso a paso?",
    titleArm: "Ինչպե՞ս համառոտ շարադրել տեքստը՝ քայլ առ քայլ",
    introEs: "Un resumen es un texto breve que recoge las ideas principales del texto original, utilizando nuestras propias palabras y sin incluir opiniones personales.",
    introArm: "Համառոտ շարադրանքը կարճ տեքստ է, որը ներկայացնում է բնօրինակ տեքստի հիմնական մտքերը՝ սեփական բառերով և առանց անձնական կարծիք արտահայտելու։",
    paso1: {
      titleEs: "Paso 1. Leer y comprender el texto",
      titleArm: "Քայլ 1. Կարդալ և հասկանալ տեքստը",
      descEs: "Primero, hay que leer el texto completo. Después, hay que identificar los personajes y los acontecimientos principales.",
      descArm: "Սկզբում անհրաժեշտ է ամբողջությամբ կարդալ տեքստը։ Այնուհետև առանձնացնել գլխավոր կերպարներին և հիմնական իրադարձությունները։",
      selfQuestions: [
        { es: "¿Quién es el protagonista?", arm: "Ո՞վ է գլխավոր հերոսը։" },
        { es: "¿Dónde ocurre la historia?", arm: "Որտե՞ղ է տեղի ունենում պատմությունը։" },
        { es: "¿Qué sucede al principio?", arm: "Ի՞նչ է տեղի ունենում սկզբում։" },
        { es: "¿Qué ocurre después?", arm: "Ի՞նչ է տեղի ունենում հետո։" },
        { es: "¿Hay algún problema?", arm: "Կա՞ որևէ խնդիր։" },
        { es: "¿Cómo termina la historia?", arm: "Ինչպե՞ս է ավարտվում պատմությունը։" },
        { es: "¿Cuál es la idea principal?", arm: "Ո՞րն է հիմնական գաղափարը։" }
      ]
    },
    paso2: {
      titleEs: "Paso 2. Eliminar la información secundaria",
      titleArm: "Քայլ 2. Հեռացնել երկրորդական տեղեկությունները",
      descEs: "No es necesario incluir todos los detalles del texto.",
      descArm: "Պարտադիր չէ տեքստի բոլոր մանրամասները ներառել համառոտ շարադրանքում։",
      incluir: [
        { es: "Personajes principales.", arm: "Գլխավոր կերպարներ։" },
        { es: "Acontecimientos importantes.", arm: "Կարևոր իրադարձություններ։" },
        { es: "El problema, si lo hay.", arm: "Խնդիրը, եթե այն կա։" },
        { es: "La solución o el desenlace.", arm: "Լուծումը կամ ավարտը։" },
        { es: "La idea principal.", arm: "Հիմնական գաղափարը։" }
      ],
      evitar: [
        { es: "Descripciones innecesarias.", arm: "Ավելորդ նկարագրություններ։" },
        { es: "Diálogos completos.", arm: "Ամբողջական երկխոսություններ։" },
        { es: "Detalles poco importantes.", arm: "Քիչ կարևոր մանրամասներ։" },
        { es: "Repeticiones.", arm: "Կրկնություններ։" },
        { es: "Opiniones personales.", arm: "Անձնական կարծիքներ։" }
      ],
      exampleOriginalEs: "Aquella fría mañana de diciembre, Alejandro se puso su abrigo azul, sus zapatos negros y una bufanda roja antes de salir de casa para visitar a su abuela.",
      exampleOriginalArm: "Դեկտեմբերյան այդ ցուրտ առավոտ Ալեխանդրոն հագավ իր կապույտ վերարկուն, սև կոշիկները և կարմիր շարֆը՝ տնից դուրս գալուց առաջ տատիկին այցելելու համար։",
      exampleResumenEs: "Alejandro sale de casa para visitar a su abuela.",
      exampleResumenArm: "Համառոտ շարադրանք․ Ալեխանդրոն տնից դուրս է գալիս՝ տատիկին այցելելու համար։",
      exampleNoteEs: "Los colores del abrigo, los zapatos y la bufanda no son importantes para entender la idea principal de la historia.",
      exampleNoteArm: "Վերարկուի, կոշիկների և շարֆի գույները կարևոր չեն պատմության հիմնական գաղափարը հասկանալու համար։"
    },
    paso3: {
      titleEs: "Paso 3. ¿En qué tiempo verbal se escribe un resumen?",
      titleArm: "Քայլ 3. Ո՞ր քերականական ժամանակով գրել համառոտ շարադրանքը",
      noteEs1: "En el examen se recomienda escribir el resumen en presente de indicativo, incluso si el texto original está escrito en pasado.",
      noteArm1: "Քննության ժամանակ խորհուրդ է տրվում համառոտ շարադրանքը գրել Presente de indicativo — Սահմանական եղանակի ներկա ժամանակով, նույնիսկ եթե բնօրինակ տեքստը գրված է անցյալ ժամանակով։",
      noteEs2: "No es una regla universal obligatoria, pero es una opción muy práctica para resumir textos literarios escolares.",
      noteArm2: "Սա պարտադիր համընդհանուր կանոն չէ, սակայն դպրոցական գրական տեքստերի համառոտ շարադրանքի համար շատ հարմար տարբերակ է։",
      verbs: [
        { past: "Encontró", present: "Encuentra", arm: "Գտավ → Գտնում է" },
        { past: "Decidió", present: "Decide", arm: "Որոշեց → Որոշում է" },
        { past: "Salió", present: "Sale", arm: "Դուրս եկավ → Դուրս է գալիս" },
        { past: "Fue", present: "Va / Es", arm: "Գնաց / Եղավ → Գնում է / Է" },
        { past: "Tenía", present: "Tiene", arm: "Ուներ → Ունի" },
        { past: "Estaba", present: "Está", arm: "Գտնվում էր → Գտնվում է" },
        { past: "Quería", present: "Quiere", arm: "Ուզում էր → Ուզում է" },
        { past: "Comprendió", present: "Comprende", arm: "Հասկացավ → Հասկանում է" },
        { past: "Aprendió", present: "Aprende", arm: "Սովորեց → Սովորում է" },
        { past: "Ayudó", present: "Ayuda", arm: "Օգնեց → Օգնում է" },
        { past: "Descubrió", present: "Descubre", arm: "Բացահայտեց → Բացահայտում է" },
        { past: "Se dio cuenta", present: "Se da cuenta", arm: "Գիտակցեց → Գիտակցում է" },
        { past: "Consiguió", present: "Consigue", arm: "Կարողացավ → Կարողանում է" },
        { past: "Regresó", present: "Regresa", arm: "Վերադարձավ → Վերադառնում է" }
      ],
      examples: [
        {
          label: "Ejemplo 1",
          origEs: "Original: Marta encontró una carta y decidió leerla.",
          resEs: "Resumen: Marta encuentra una carta y decide leerla.",
          arm: "Մարտան նամակ է գտնում և որոշում է կարդալ այն։"
        },
        {
          label: "Ejemplo 2",
          origEs: "Original: Pedro estaba preocupado porque no sabía cómo ayudar a su amigo.",
          resEs: "Resumen: Pedro está preocupado porque no sabe cómo ayudar a su amigo.",
          arm: "Պեդրոն անհանգստացած է, քանի որ չգիտի՝ ինչպես օգնել իր ընկերոջը։"
        },
        {
          label: "Ejemplo 3",
          origEs: "Original: Comprendí que había cometido un error.",
          resEs: "Resumen: El narrador comprende que ha cometido un error.",
          arm: "Պատմողը հասկանում է, որ սխալ է թույլ տվել։"
        }
      ],
      warningEs: "Atención: no es necesario pasar mecánicamente todos los verbos al presente. Si una acción ocurrió antes que otra, se puede mantener el tiempo pasado adecuado.",
      warningArm: "Ուշադրություն․ անհրաժեշտ չէ մեխանիկորեն բոլոր բայերը դարձնել ներկա ժամանակ։ Եթե գործողությունը տեղի է ունեցել մեկ այլ գործողությունից առաջ, կարելի է պահպանել համապատասխան անցյալ ժամանակը։"
    },
    paso4: {
      titleEs: "Paso 4. Escribir en tercera persona",
      titleArm: "Քայլ 4. Գրել երրորդ դեմքով",
      noteEs: "Si el narrador cuenta su historia en primera persona, en el resumen normalmente hablamos de él en tercera persona.",
      noteArm: "Եթե պատմողը պատմում է իր մասին առաջին դեմքով, համառոտ շարադրանքում մենք սովորաբար խոսում ենք նրա մասին երրորդ դեմքով։",
      rows: [
        { orig: "Yo encontré una carta.", res: "El narrador encuentra una carta.", arm: "Ես նամակ գտա → Պատմողը նամակ է գտնում։" },
        { orig: "Me sentí feliz.", res: "El narrador se siente feliz.", arm: "Ես ինձ երջանիկ զգացի → Պատմողն իրեն երջանիկ է զգում։" },
        { orig: "Mi abuelo me ayudó.", res: "El abuelo ayuda al protagonista.", arm: "Պապիկս ինձ օգնեց → Պապիկն օգնում է գլխավոր հերոսին։" },
        { orig: "Decidimos regresar.", res: "Los personajes deciden regresar.", arm: "Որոշեցինք վերադառնալ → Կերպարները որոշում են վերադառնալ։" },
        { orig: "Comprendí la importancia de la amistad.", res: "El protagonista comprende la importancia de la amistad.", arm: "Հասկացա ընկերության կարևորությունը → Գլխավոր հերոսը հասկանում է ընկերության կարևորությունը։" }
      ]
    },
    paso5: {
      titleEs: "Paso 5. Organizar el resumen por frases",
      titleArm: "Քայլ 5. Համառոտ շարադրանքը կառուցել ըստ նախադասությունների",
      phrases: [
        {
          num: "1",
          titleEs: "Primera frase",
          titleArm: "Առաջին նախադասություն",
          descEs: "Presenta al protagonista y la situación inicial.",
          descArm: "Ներկայացրո՛ւ գլխավոր հերոսին և սկզբնական իրավիճակը։",
          exEs: "El texto narra la historia de un niño que encuentra un álbum antiguo.",
          exArm: "Տեքստը պատմում է մի տղայի մասին, որը հին ալբոմ է գտնում։"
        },
        {
          num: "2",
          titleEs: "Segunda frase",
          titleArm: "Երկրորդ նախադասություն",
          descEs: "Explica el acontecimiento principal.",
          descArm: "Ներկայացրո՛ւ հիմնական իրադարձությունը։",
          exEs: "Su abuela le cuenta las historias que se esconden detrás de las fotografías.",
          exArm: "Տատիկը պատմում է նրան լուսանկարների հետևում թաքնված պատմությունները։"
        },
        {
          num: "3",
          titleEs: "Tercera frase",
          titleArm: "Երրորդ նախադասություն",
          descEs: "Explica cómo evoluciona la situación.",
          descArm: "Բացատրի՛ր, թե ինչպես է զարգանում իրավիճակը։",
          exEs: "El protagonista descubre el valor de los recuerdos familiares.",
          exArm: "Գլխավոր հերոսը բացահայտում է ընտանեկան հիշողությունների արժեքը։"
        },
        {
          num: "4",
          titleEs: "Cuarta frase",
          titleArm: "Չորրորդ նախադասություն",
          descEs: "Presenta el desenlace o la enseñanza, si aparece en el texto.",
          descArm: "Ներկայացրո՛ւ ավարտը կամ դասը, եթե այն առկա է տեքստում։",
          exEs: "Finalmente, decide conservar las historias para las futuras generaciones.",
          exArm: "Ի վերջո նա որոշում է պահպանել պատմությունները ապագա սերունդների համար։"
        }
      ],
      noteEs: "Estas cuatro frases son una estructura orientativa. Si el texto es breve, dos o tres frases también pueden ser suficientes.",
      noteArm: "Այս չորս նախադասությունները օրինակելի կառուցվածք են։ Եթե տեքստը կարճ է, երկու կամ երեք նախադասությունը նույնպես կարող է բավարար լինել։"
    },
    paso6: {
      titleEs: "Paso 6. Utilizar conectores",
      titleArm: "Քայլ 6. Օգտագործել կապակցող բառեր",
      conectores: [
        { es: "Al principio", arm: "Սկզբում" },
        { es: "En primer lugar", arm: "Նախևառաջ" },
        { es: "Después", arm: "Հետո" },
        { es: "A continuación", arm: "Այնուհետև" },
        { es: "Más tarde", arm: "Ավելի ուշ" },
        { es: "Mientras tanto", arm: "Այդ ընթացքում" },
        { es: "Sin embargo", arm: "Սակայն" },
        { es: "Por eso", arm: "Այդ պատճառով" },
        { es: "Como consecuencia", arm: "Որպես հետևանք" },
        { es: "Finalmente", arm: "Վերջում" },
        { es: "Al final", arm: "Ի վերջո" }
      ]
    },
    paso7: {
      titleEs: "Paso 7. Revisar el resumen — Lista de comprobación",
      titleArm: "Քայլ 7. Ստուգել համառոտ շարադրանքը — Ստուգաթերթ",
      checklist: [
        { es: "He incluido la idea principal.", arm: "Ներառել եմ հիմնական գաղափարը։" },
        { es: "He utilizado mis propias palabras.", arm: "Օգտագործել եմ սեփական բառերը։" },
        { es: "He mantenido la coherencia de los tiempos verbales.", arm: "Պահպանել եմ ժամանակների համաձայնությունը։" },
        { es: "He eliminado los detalles innecesarios.", arm: "Հեռացրել եմ ավելորդ մանրամասները։" },
        { es: "No he escrito mi opinión personal.", arm: "Չեմ գրել անձնական կարծիքս։" },
        { es: "He respetado el sentido del texto original.", arm: "Պահպանել եմ բնօրինակի իմաստը։" }
      ]
    }
  },

  practicalExample: {
    sectionTitleEs: "2. Ejemplo práctico de cómo resumir un texto",
    sectionTitleArm: "Գործնական օրինակ՝ ինչպես համառոտ շարադրել տեքստը",
    titleEs: "La biblioteca del abuelo",
    titleArm: "Պապիկի գրադարանը",
    paragraphs: [
      {
        es: "Aquella tarde de otoño, Nicolás decidió visitar a su abuelo. Al entrar en su casa, descubrió una pequeña biblioteca que nunca había visto.",
        arm: "Աշնանային այդ կեսօրին Նիկոլասը որոշեց այցելել պապիկին։ Տուն մտնելիս նա հայտնաբերեց մի փոքրիկ գրադարան, որը նախկինում չէր տեսել։"
      },
      {
        es: "Su abuelo le explicó que había dedicado gran parte de su vida a coleccionar libros. Cada uno de ellos guardaba una historia especial. Mientras escuchaba sus palabras, Nicolás comprendió que los libros eran ventanas abiertas a mundos desconocidos.",
        arm: "Պապիկը բացատրեց, որ իր կյանքի մեծ մասը նվիրել էր գրքեր հավաքելուն։ Դրանցից յուրաքանչյուրը մի յուրահատուկ պատմություն էր պահպանում։ Լսելով նրա խոսքերը՝ Նիկոլասը հասկացավ, որ գրքերը դեպի անծանոթ աշխարհներ բացվող պատուհաններ են։"
      },
      {
        es: "Antes de regresar a casa, su abuelo le regaló una novela de aventuras. Desde aquel día, Nicolás comenzó a leer todas las noches y descubrió una nueva afición.",
        arm: "Տուն վերադառնալուց առաջ պապիկը նրան արկածային վեպ նվիրեց։ Այդ օրվանից Նիկոլասը սկսեց ամեն երեկո կարդալ և նոր հետաքրքրություն բացահայտեց։"
      }
    ],
    analysis: [
      { qEs: "¿Quién es el protagonista?", qArm: "Ո՞վ է գլխավոր հերոսը։", aEs: "Nicolás.", aArm: "Նիկոլասը։" },
      { qEs: "¿A quién visita?", qArm: "Ո՞ւմ է այցելում։", aEs: "A su abuelo.", aArm: "Պապիկին։" },
      { qEs: "¿Qué descubre?", qArm: "Ի՞նչ է հայտնաբերում։", aEs: "Una biblioteca.", aArm: "Գրադարան։" },
      { qEs: "¿Qué le explica su abuelo?", qArm: "Ի՞նչ է բացատրում պապիկը։", aEs: "El valor de los libros.", aArm: "Գրքերի արժեքը։" },
      { qEs: "¿Qué regalo recibe?", qArm: "Ի՞նչ նվեր է ստանում։", aEs: "Una novela.", aArm: "Վեպ։" },
      { qEs: "¿Cómo termina la historia?", qArm: "Ինչպե՞ս է ավարտվում պատմությունը։", aEs: "Descubre su afición por la lectura.", aArm: "Բացահայտում է ընթերցանության հանդեպ իր հետաքրքրությունը։" }
    ],
    stepSentences: [
      {
        label: "Frase 1 — ¿Quién y qué hace?",
        es: "Nicolás visita a su abuelo y descubre una biblioteca en su casa.",
        arm: "Նիկոլասն այցելում է պապիկին և նրա տանը գրադարան է հայտնաբերում։"
      },
      {
        label: "Frase 2 — ¿Qué ocurre después?",
        es: "Su abuelo le explica el valor de los libros y le regala una novela.",
        arm: "Պապիկը բացատրում է նրան գրքերի արժեքը և վեպ նվիրում։"
      },
      {
        label: "Frase 3 — ¿Cómo termina?",
        es: "Finalmente, Nicolás descubre su afición por la lectura.",
        arm: "Ի վերջո Նիկոլասը բացահայտում է ընթերցանության հանդեպ իր հետաքրքրությունը։"
      }
    ],
    fullResumenEs: "Nicolás visita a su abuelo y descubre una biblioteca en su casa. Su abuelo le explica el valor de los libros y le regala una novela. Finalmente, Nicolás descubre su afición por la lectura.",
    fullResumenArm: "Նիկոլասն այցելում է պապիկին և նրա տանը գրադարան է հայտնաբերում։ Պապիկը բացատրում է նրան գրքերի արժեքը և վեպ նվիրում։ Ի վերջո Նիկոլասը բացահայտում է ընթերցանության հանդեպ իր հետաքրքրությունը։",
    commonErrors: [
      {
        wrongEs: "Yo creo que Nicolás es bueno.",
        wrongArm: "Ես կարծում եմ, որ Նիկոլասը լավն է։ (Սխալ է՝ անձնական կարծիք չի գրվում։)",
        rightEs: "Nicolás descubre el valor de los libros.",
        arm: "Անձնական կարծիք չի գրվում։ Ճիշտ՝ Նիկոլասը բացահայտում է գրքերի արժեքը։"
      },
      {
        wrongEs: "Me ha gustado mucho el texto.",
        wrongArm: "Տեքստն ինձ շատ դուր եկավ։ (Սխալ է՝ անձնական կարծիք չի գրվում։)",
        rightEs: "El texto narra el descubrimiento de una nueva afición.",
        arm: "Չգրել՝ «Տեքստը ինձ դուր եկավ»։ Ճիշտ՝ «Տեքստը պատմում է նոր հետաքրքրության բացահայտման մասին»։"
      },
      {
        wrongEs: "Nicolás visita a su abuelo y descubrió una biblioteca.",
        wrongArm: "Նիկոլասն այցելում է պապիկին և հայտնաբերեց գրադարան։ (Սխալ է՝ ժամանակները խառնված են։)",
        rightEs: "Nicolás visita a su abuelo y descubre una biblioteca.",
        arm: "Պահպանել ժամանակների համաձայնությունը (ներկա ժամանակ)։"
      },
      {
        wrongEs: "Copiar todo el texto.",
        wrongArm: "Արտագրել ամբողջ տեքստը։ (Սխալ է՝ պետք է գրել սեփական բառերով։)",
        rightEs: "Explicar las ideas principales con palabras propias.",
        arm: "Չարտագրել ամբողջ տեքստը, այլ շարադրել հիմնական մտքերը սեփական բառերով։"
      }
    ],
    errorNoteEs: "Importante: no escribas «Me gusta el texto», «pienso que», «en mi opinión» ni «creo que». Un resumen no es una opinión personal.",
    errorNoteArm: "Կարևոր է․ մի՛ գրիր՝ Me gusta el texto, pienso que, en mi opinión, creo que։ Համառոտ շարադրանքը անձնական կարծիք չէ։"
  },

  threeGenres: {
    titleEs: "3. Los tres grandes géneros literarios",
    titleArm: "Երեք հիմնական գրական ժանրերը",
    overview: [
      { es: "Narrativa", arm: "Պատմողական", shortEs: "Cuenta una historia.", shortArm: "Պատմում է պատմություն։" },
      { es: "Lírica", arm: "Քնարական", shortEs: "Expresa sentimientos.", shortArm: "Արտահայտում է զգացմունքներ։" },
      { es: "Teatro", arm: "Դրամատիկական", shortEs: "Representa una acción.", shortArm: "Բեմականացնում է գործողություն։" }
    ],
    details: [
      {
        code: "A.",
        titleEs: "Género narrativo",
        titleArm: "Պատմողական ժանր",
        defEs: "El género narrativo cuenta una historia real o ficticia mediante un narrador.",
        defArm: "Պատմողական ժանրը պատմողի միջոցով ներկայացնում է իրական կամ հորինված պատմություն։",
        features: [
          { es: "Presencia de un narrador", arm: "Պատմողի առկայություն" },
          { es: "Personajes", arm: "Կերպարներ" },
          { es: "Acontecimientos", arm: "Իրադարձություններ" },
          { es: "Tiempo y espacio", arm: "Ժամանակ և տարածություն" },
          { es: "Predominio actual de la prosa", arm: "Ներկայում հիմնականում արձակ ձև" },
          { es: "Narrador en primera o tercera persona", arm: "Առաջին կամ երրորդ դեմքով պատմող" },
          { es: "Historia generalmente ficticia", arm: "Հիմնականում հորինված պատմություն" }
        ],
        examplesEs: "Ejemplos: novela, cuento, fábula, leyenda.",
        examplesArm: "Օրինակներ՝ վեպ, պատմվածք, առակ, լեգենդ։",
        justifyQEs: "¿A qué género literario pertenece el texto? Justifica tu respuesta.",
        justifyQArm: "Ո՞ր գրական ժանրին է պատկանում տեքստը։ Հիմնավորի՛ր պատասխանդ։",
        justifyAEs: "Pertenece al género narrativo porque un narrador cuenta una historia en la que aparecen personajes y acontecimientos. Además, está escrito en prosa.",
        justifyAArm: "Այն պատկանում է պատմողական ժանրին, քանի որ պատմողը ներկայացնում է մի պատմություն, որտեղ կան կերպարներ և իրադարձություններ։ Բացի այդ, տեքստը գրված է արձակով։"
      },
      {
        code: "B.",
        titleEs: "Género lírico",
        titleArm: "Քնարական ժանր",
        defEs: "El género lírico expresa emociones, pensamientos y sentimientos mediante una voz poética y un lenguaje expresivo.",
        defArm: "Քնարական ժանրը բանաստեղծական ձայնի և արտահայտիչ լեզվի միջոցով փոխանցում է զգացմունքներ, մտքեր և ապրումներ։",
        features: [
          { es: "Expresión de sentimientos", arm: "Զգացմունքների արտահայտում" },
          { es: "Subjetividad", arm: "Սուբյեկտիվություն" },
          { es: "Uso frecuente del verso", arm: "Չափածոյի հաճախակի կիրառում" },
          { es: "Ritmo y musicalidad", arm: "Ռիթմ և երաժշտականություն" },
          { es: "Uso de figuras literarias", arm: "Գրական արտահայտչամիջոցների կիրառում" },
          { es: "Posibilidad de prosa poética", arm: "Բանաստեղծական արձակի հնարավորություն" }
        ],
        examplesEs: "Ejemplos: poema, canción, oda, elegía.",
        examplesArm: "Օրինակներ՝ բանաստեղծություն, երգ, ներբող, էլեգիա։",
        justifyQEs: "¿Cómo justificar el género lírico en el examen?",
        justifyQArm: "Ինչպե՞ս հիմնավորել քնարական ժանրը քննության ժամանակ։",
        justifyAEs: "Pertenece al género lírico porque la voz poética expresa sus sentimientos y emociones. Está escrito en verso y utiliza recursos literarios.",
        justifyAArm: "Այն պատկանում է քնարական ժանրին, քանի որ բանաստեղծական ձայնն արտահայտում է զգացմունքներ և ապրումներ։ Տեքստը գրված է չափածո և պարունակում է գրական արտահայտչամիջոցներ։"
      },
      {
        code: "C.",
        titleEs: "Género teatral o dramático",
        titleArm: "Դրամատիկական ժանր",
        defEs: "El género teatral presenta acciones mediante los diálogos de los personajes y está destinado a ser representado ante un público.",
        defArm: "Դրամատիկական ժանրը ներկայացնում է գործողություններ կերպարների երկխոսությունների միջոցով և նախատեսված է հանդիսատեսի առաջ բեմադրվելու համար։",
        features: [
          { es: "Diálogos entre personajes", arm: "Կերպարների երկխոսություններ" },
          { es: "Acotaciones", arm: "Բեմական ցուցումներ" },
          { es: "Generalmente no hay narrador", arm: "Սովորաբար պատմող չկա" },
          { es: "Representación escénica", arm: "Բեմական ներկայացում" },
          { es: "Actores y público", arm: "Դերասաններ և հանդիսատես" },
          { es: "Decorado, vestuario y atrezo", arm: "Բեմի ձևավորում, հագուստ և բեմական պարագաներ" },
          { es: "Puede estar escrito en prosa o verso", arm: "Կարող է գրված լինել արձակով կամ չափածո" }
        ],
        examplesEs: "Ejemplos: comedia, tragedia, drama.",
        examplesArm: "Օրինակներ՝ կատակերգություն, ողբերգություն, դրամա։",
        justifyQEs: "¿Cómo justificar el género teatral en el examen?",
        justifyQArm: "Ինչպե՞ս հիմնավորել դրամատիկական ժանրը քննության ժամանակ։",
        justifyAEs: "Pertenece al género teatral porque la acción se desarrolla mediante los diálogos de los personajes, aparecen acotaciones y el texto está destinado a ser representado en un escenario.",
        justifyAArm: "Այն պատկանում է դրամատիկական ժանրին, քանի որ գործողությունը զարգանում է կերպարների երկխոսությունների միջոցով, առկա են բեմական ցուցումներ, և տեքստը նախատեսված է բեմում ներկայացնելու համար։"
      }
    ],
    comparisonRows: [
      {
        narEs: "Cuenta", narArm: "Պատմում է",
        lirEs: "Expresa", lirArm: "Արտահայտում է",
        teaEs: "Representa", teaArm: "Բեմականացնում է"
      },
      {
        narEs: "Narrador", narArm: "Պատմող",
        lirEs: "Voz poética", lirArm: "Բանաստեղծական ձայն",
        teaEs: "Personajes", teaArm: "Կերպարներ"
      },
      {
        narEs: "Historia", narArm: "Պատմություն",
        lirEs: "Sentimientos", lirArm: "Զգացմունքներ",
        teaEs: "Acción y diálogo", teaArm: "Գործողություն և երկխոսություն"
      },
      {
        narEs: "Prosa habitualmente", narArm: "Սովորաբար արձակ",
        lirEs: "Verso habitualmente", lirArm: "Սովորաբար չափածո",
        teaEs: "Diálogos y acotaciones", teaArm: "Երկխոսություններ և բեմական ցուցումներ"
      }
    ],
    comparisonTipEs: "Al determinar el género literario, no te fijes únicamente en si el texto está escrito en prosa o en verso. Lo más importante son la finalidad y la estructura del texto.",
    comparisonTipArm: "Գրական ժանրը որոշելիս միայն մի՛ նայիր՝ տեքստը արձակո՞վ է գրված, թե՞ չափածո։ Ամենակարևորը տեքստի նպատակը և կառուցվածքն են։"
  },

  howToSummarizeEachGenre: {
    titleEs: "4. ¿Cómo resumir cada género literario?",
    titleArm: "Ինչպե՞ս համառոտ շարադրել յուրաքանչյուր գրական ժանրը",
    items: [
      {
        titleEs: "Narrativa",
        titleArm: "Պատմողական տեքստ",
        guideEs: "Hay que presentar quién es el protagonista, qué ocurre y cómo termina la historia.",
        guideArm: "Պետք է ներկայացնել՝ ով է գլխավոր հերոսը, ինչ է տեղի ունենում և ինչպես է ավարտվում պատմությունը։",
        structure: [
          { es: "1. El texto narra la historia de…", arm: "1. Տեքստը պատմում է … պատմությունը։" },
          { es: "2. El protagonista…", arm: "2. Գլխավոր հերոսը…" },
          { es: "3. Después…", arm: "3. Հետո…" },
          { es: "4. Finalmente…", arm: "4. Վերջում…" }
        ],
        exampleEs: "El texto narra la historia de un niño que ayuda a su vecino. Gracias a su gesto, ambos se hacen amigos.",
        exampleArm: "Տեքստը պատմում է մի տղայի մասին, որն օգնում է իր հարևանին։ Նրա բարի արարքի շնորհիվ նրանք ընկերանում են։"
      },
      {
        titleEs: "Lírica",
        titleArm: "Քնարական տեքստ",
        guideEs: "Hay que explicar de qué trata el poema, qué sentimientos expresa la voz poética y qué idea transmite.",
        guideArm: "Պետք է ներկայացնել, թե ինչի մասին է բանաստեղծությունը, ինչ զգացմունքներ է արտահայտում բանաստեղծական ձայնը և ինչ գաղափար է փոխանցում։",
        structure: [
          { es: "1. El poema trata de…", arm: "1. Բանաստեղծությունը … մասին է։" },
          { es: "2. La voz poética expresa…", arm: "2. Բանաստեղծական ձայնն արտահայտում է…" },
          { es: "3. El poema transmite…", arm: "3. Բանաստեղծությունը փոխանցում է…" }
        ],
        exampleEs: "El poema trata de la llegada de la primavera. La voz poética expresa alegría y admiración por la naturaleza. El poema transmite una sensación de esperanza.",
        exampleArm: "Բանաստեղծությունը գարնան գալուստի մասին է։ Բանաստեղծական ձայնն արտահայտում է ուրախություն և հիացմունք բնության նկատմամբ։ Բանաստեղծությունը հույսի զգացում է փոխանցում։"
      },
      {
        titleEs: "Teatro",
        titleArm: "Դրամատիկական տեքստ",
        guideEs: "Hay que indicar quiénes hablan, sobre qué conversan y a qué resultado llegan. No hay que copiar todo el diálogo.",
        guideArm: "Պետք է ներկայացնել, թե ովքեր են խոսում, ինչի մասին են խոսում և ինչ արդյունքի են հասնում։ Պետք չէ արտագրել ամբողջ երկխոսությունը։",
        structure: [
          { es: "1. El fragmento presenta una conversación entre…", arm: "1. Հատվածը ներկայացնում է զրույց … միջև։" },
          { es: "2. Los personajes hablan sobre…", arm: "2. Կերպարները խոսում են … մասին։" },
          { es: "3. Finalmente, deciden…", arm: "3. Ի վերջո նրանք որոշում են…" }
        ],
        exampleEs: "El fragmento presenta una conversación entre dos hermanos que quieren preparar una sorpresa para su madre. Finalmente, deciden decorar la casa juntos.",
        exampleArm: "Հատվածը ներկայացնում է երկու եղբայրների զրույցը, որոնք ցանկանում են անակնկալ պատրաստել իրենց մայրիկի համար։ Ի վերջո նրանք որոշում են միասին զարդարել տունը։"
      }
    ]
  }
};

// PART: Theory (Popular & Culta, Romance/Leyenda/Cuento/Mito, Lenguaje literario, 11 Otros preguntas, Plantillas & Lo imprescindible)
export const THEORY_DATA = {
  introNoteRu:
    "По фотографиям из тетради добавлены все остальные темы, которые необходимо повторить: определения, отличия, примеры, экзаменационные вопросы и ответы на испанском и армянском.",

  literaturaPopular: {
    titleEs: "1. La literatura popular",
    titleArm: "Ժողովրդական գրականություն",
    defEs: "La literatura popular pertenece al pueblo. Sus obras suelen ser anónimas, se transmiten oralmente de generación en generación y pueden sufrir modificaciones con el paso del tiempo.",
    defArm: "Ժողովրդական գրականությունը պատկանում է ժողովրդին։ Ստեղծագործությունների հեղինակները սովորաբար անհայտ են։ Դրանք բանավոր փոխանցվում են սերնդեսերունդ և ժամանակի ընթացքում կարող են փոփոխվել։",
    features: [
      { es: "Autoría anónima", arm: "Անհայտ հեղինակ" },
      { es: "Transmisión oral", arm: "Բանավոր փոխանցում" },
      { es: "De generación en generación", arm: "Սերնդեսերունդ" },
      { es: "Puede sufrir modificaciones", arm: "Կարող է փոփոխությունների ենթարկվել" },
      { es: "Obras generalmente breves", arm: "Հիմնականում կարճ ստեղծագործություններ" },
      { es: "Escrita en prosa o en verso cuando se recoge por escrito", arm: "Գրավոր պահպանման դեպքում՝ արձակ կամ չափածո" },
      { es: "Uso frecuente de estribillos", arm: "Կրկներգերի հաճախակի կիրառում" },
      { es: "Pronunciación coloquial", arm: "Խոսակցական արտասանություն" },
      { es: "Uso de palabras que imitan sonidos", arm: "Ձայներ ընդօրինակող բառերի կիրառում" },
      { es: "Llamadas de atención al receptor", arm: "Ունկնդրի ուշադրությունը գրավող արտահայտություններ" }
    ],
    examples: [
      { es: "Los romances tradicionales", arm: "Ավանդական ռոմանսներ" },
      { es: "Las leyendas", arm: "Լեգենդներ" },
      { es: "Los mitos", arm: "Առասպելներ" },
      { es: "Los cuentos tradicionales", arm: "Ժողովրդական հեքիաթներ" },
      { es: "Los villancicos", arm: "Սուրբ Ծննդյան երգեր" },
      { es: "Las nanas", arm: "Օրորոցային երգեր" },
      { es: "Las coplas", arm: "Ժողովրդական երգատներ" },
      { es: "Las canciones de trabajo", arm: "Աշխատանքային երգեր" },
      { es: "Las canciones de amor", arm: "Սիրային երգեր" }
    ],
    questions: [
      {
        num: "1.",
        qEs: "¿Qué es la literatura popular?",
        qArm: "Ի՞նչ է ժողովրդական գրականությունը։",
        aEs: "Es la literatura que pertenece al pueblo y se transmite tradicionalmente de forma oral.",
        aArm: "Այն գրականությունն է, որը պատկանում է ժողովրդին և ավանդաբար փոխանցվում է բանավոր ձևով։"
      },
      {
        num: "2.",
        qEs: "¿Por qué las obras populares son generalmente anónimas?",
        qArm: "Ինչո՞ւ ժողովրդական ստեղծագործությունների հեղինակները սովորաբար անհայտ են։",
        aEs: "Porque se desconoce o no se recuerda quién las creó.",
        aArm: "Քանի որ հայտնի չէ կամ չի հիշվում, թե ով է դրանք ստեղծել։"
      },
      {
        num: "3.",
        qEs: "¿Cómo se transmite la literatura popular?",
        qArm: "Ինչպե՞ս է փոխանցվում ժողովրդական գրականությունը։",
        aEs: "Se transmite oralmente de generación en generación.",
        aArm: "Այն բանավոր փոխանցվում է սերնդեսերունդ։"
      },
      {
        num: "4.",
        qEs: "¿Por qué puede sufrir modificaciones?",
        qArm: "Ինչո՞ւ կարող է փոփոխությունների ենթարկվել։",
        aEs: "Porque, al transmitirse oralmente, cada persona puede cambiar algunos detalles de la obra.",
        aArm: "Քանի որ բանավոր փոխանցման ընթացքում յուրաքանչյուր մարդ կարող է փոխել ստեղծագործության որոշ մանրամասներ։"
      },
      {
        num: "5.",
        qEs: "¿Por qué se han recogido por escrito muchas obras populares?",
        qArm: "Ինչո՞ւ ժողովրդական բազմաթիվ ստեղծագործություններ գրի են առնվել։",
        aEs: "Con el fin de conservarlas y evitar que desaparezcan.",
        aArm: "Դրանք պահպանելու և անհետացումը կանխելու նպատակով։"
      },
      {
        num: "6.",
        qEs: "¿Qué es un estribillo?",
        qArm: "Ի՞նչ է կրկներգը։",
        aEs: "Es un conjunto de versos que se repite a lo largo de una canción o un poema.",
        aArm: "Տողերի խումբ է, որը կրկնվում է երգի կամ բանաստեղծության ընթացքում։"
      },
      {
        num: "7.",
        qEs: "¿Puede la literatura popular estar escrita en prosa y en verso?",
        qArm: "Կարո՞ղ է ժողովրդական գրականությունը գրված լինել արձակով և չափածո։",
        aEs: "Sí. Por ejemplo, los cuentos tradicionales suelen estar en prosa y los romances en verso.",
        aArm: "Այո՛։ Օրինակ՝ ժողովրդական հեքիաթները սովորաբար արձակ են, իսկ ռոմանսները՝ չափածո։"
      }
    ]
  },

  literaturaCulta: {
    titleEs: "2. La literatura culta",
    titleArm: "Հեղինակային գրականություն",
    defEs: "La literatura culta se elabora generalmente por escrito y suele tener un autor conocido. Su lenguaje es fruto de la elaboración y la planificación del autor, como demuestra la riqueza del vocabulario y la variedad de recursos literarios.",
    defArm: "Հեղինակային գրականությունը սովորաբար ստեղծվում է գրավոր ձևով և ունի հայտնի հեղինակ։ Նրա լեզուն հեղինակի մշակման և նախապես մտածված աշխատանքի արդյունքն է, ինչի մասին վկայում են հարուստ բառապաշարը և գրական արտահայտչամիջոցների բազմազանությունը։",
    features: [
      { es: "Autor generalmente conocido", arm: "Սովորաբար հայտնի հեղինակ" },
      { es: "Elaboración escrita", arm: "Գրավոր ստեղծագործում" },
      { es: "Lenguaje elaborado", arm: "Մշակված լեզու" },
      { es: "Vocabulario variado", arm: "Բազմազան բառապաշար" },
      { es: "Planificación de la obra", arm: "Ստեղծագործության նախնական պլանավորում" },
      { es: "Variedad de recursos literarios", arm: "Գրական արտահայտչամիջոցների բազմազանություն" },
      { es: "Texto generalmente estable", arm: "Հիմնականում կայուն տեքստ" },
      { es: "Difusión manuscrita, impresa o digital", arm: "Ձեռագիր, տպագիր կամ թվային տարածում" }
    ],
    comparison: [
      { popEs: "Autor desconocido", popArm: "Անհայտ հեղինակ", culEs: "Autor generalmente conocido", culArm: "Սովորաբար հայտնի հեղինակ" },
      { popEs: "Tradición oral", popArm: "Բանավոր ավանդույթ", culEs: "Elaboración escrita", culArm: "Գրավոր ստեղծագործում" },
      { popEs: "Puede presentar distintas versiones", popArm: "Կարող է ունենալ տարբեր տարբերակներ", culEs: "El texto suele mantenerse estable", culArm: "Տեքստը սովորաբար պահպանվում է նույն ձևով" },
      { popEs: "Frecuentes repeticiones y estribillos", popArm: "Հաճախակի կրկնություններ և կրկներգեր", culEs: "Lenguaje planificado y elaborado", culArm: "Նախապես մտածված և մշակված լեզու" }
    ],
    importantNoteEs: "Importante: la literatura popular también puede tener un vocabulario rico y figuras literarias, y una obra culta puede estar escrita con un lenguaje sencillo. Por eso hay que fijarse también en el origen y la forma de transmisión de la obra.",
    importantNoteArm: "Կարևոր է․ ժողովրդական գրականությունը նույնպես կարող է ունենալ հարուստ բառապաշար և գրական արտահայտչամիջոցներ։ Հեղինակային ստեղծագործությունն էլ կարող է գրված լինել պարզ լեզվով։ Հետևաբար պետք է ուշադրություն դարձնել նաև ստեղծագործության ծագմանը և փոխանցման ձևին։",
    questions: [
      {
        num: "1.",
        qEs: "¿Qué es la literatura culta?",
        qArm: "Ի՞նչ է հեղինակային գրականությունը։",
        aEs: "Es la literatura de creación individual, elaborada generalmente por escrito y con un autor conocido.",
        aArm: "Անհատական ստեղծագործության արդյունք հանդիսացող գրականությունն է, որը հիմնականում ստեղծվում է գրավոր ձևով և ունի հայտնի հեղինակ։"
      },
      {
        num: "2.",
        qEs: "¿Cómo se difundía antiguamente la literatura culta?",
        qArm: "Ինչպե՞ս էր տարածվում հեղինակային գրականությունը նախկինում։",
        aEs: "Primero mediante copias manuscritas y, posteriormente, mediante copias impresas.",
        aArm: "Սկզբում ձեռագիր օրինակների, իսկ հետագայում՝ տպագիր օրինակների միջոցով։"
      },
      {
        num: "3.",
        qEs: "¿Cuál es la principal diferencia entre la literatura popular y la culta?",
        qArm: "Ո՞րն է ժողովրդական և հեղինակային գրականության հիմնական տարբերությունը։",
        aEs: "La literatura popular suele ser anónima y de transmisión oral, mientras que la literatura culta suele tener un autor conocido y se elabora por escrito.",
        aArm: "Ժողովրդական գրականությունը սովորաբար անհայտ հեղինակ ունի և փոխանցվում է բանավոր, մինչդեռ հեղինակային գրականությունը սովորաբար հայտնի հեղինակ ունի և ստեղծվում է գրավոր ձևով։"
      }
    ]
  },

  subgenres: {
    titleEs: "3. El romance, la leyenda, el cuento y el mito",
    titleArm: "Ռոմանսը, լեգենդը, պատմվածքը և առասպելը",
    introEs: "Estos cuatro conceptos también aparecen en el cuaderno. Es muy importante saber no solo definirlos, sino también reconocer el tipo de texto.",
    introArm: "Այս չորս հասկացությունները նույնպես գրված են տետրում։ Շատ կարևոր է կարողանալ ոչ միայն սահմանել դրանք, այլև ճանաչել տեքստի տեսակը։",
    romance: {
      titleEs: "3.1. El romance",
      titleArm: "Ռոմանս",
      defEs: "El romance es un poema formado por un número indefinido de versos octosílabos, con rima asonante en los versos pares y sin rima obligatoria en los impares.",
      defArm: "Ռոմանսը բանաստեղծություն է, որը կազմված է անորոշ քանակով ութվանկանի տողերից։ Զույգ տողերն ունեն ձայնավորային հանգ, իսկ կենտ տողերը պարտադիր հանգավորում չունեն։",
      vocab: [
        { es: "El verso", arm: "Բանաստեղծական տող" },
        { es: "La estrofa", arm: "Բանաստեղծական տուն" },
        { es: "La sílaba", arm: "Վանկ" },
        { es: "Octosílabo", arm: "Ութվանկանի" },
        { es: "La métrica", arm: "Բանաստեղծական չափ" },
        { es: "La rima", arm: "Հանգ" },
        { es: "Rima asonante", arm: "Ձայնավորային հանգ" },
        { es: "Rima consonante", arm: "Լիակատար հանգ" },
        { es: "Versos pares", arm: "Զույգ տողեր" },
        { es: "Versos impares", arm: "Կենտ տողեր" },
        { es: "Versos sueltos", arm: "Չհանգավորվող տողեր" },
        { es: "La sinalefa", arm: "Հարակից ձայնավորների միավորում" }
      ],
      poemTitleEs: "El pastor de la montaña",
      poemTitleArm: "Լեռան հովիվը",
      poemLines: [
        { es: "Por el valle va un pastor", arm: "Հովիտով մի հովիվ է անցնում՝", meter: "7+1 = 8–" },
        { es: "con su pequeña guitarra.", arm: "Իր փոքրիկ կիթառով։", meter: "8a (a-a)" },
        { es: "Los pájaros lo saludan", arm: "Թռչունները ողջունում են նրան,", meter: "8–" },
        { es: "cuando cruza las montañas.", arm: "Երբ նա անցնում է լեռներով։", meter: "8a (a-a)" },
        { es: "El pastor recoge flores", arm: "Հովիվը ծաղիկներ է հավաքում,", meter: "8–" },
        { es: "para llevar a su casa.", arm: "Որպեսզի տուն տանի։", meter: "8a (a-a)" },
        { es: "Sus amigos lo reciben", arm: "Ընկերները դիմավորում են նրան", meter: "8–" },
        { es: "con canciones de esperanza.", arm: "Հույսով լի երգերով։", meter: "8a (a-a)" }
      ],
      poemMetaEs: "Versos pares: rima asonante a-a · Versos impares: sin rima obligatoria.",
      poemMetaArm: "Զույգ տողեր՝ ձայնավորային հանգ a-a · Կենտ տողեր՝ պարտադիր հանգ չունեն։",
      syllableRule: {
        titleEs: "¿Cómo contar las sílabas?",
        titleArm: "Ինչպե՞ս հաշվել վանկերը",
        verso2Es: "Verso 2: Con su pequeña guitarra. → Con / su / pe / que / ña / gui / ta / rra = 8 sílabas.",
        verso2Arm: "2-րդ տող՝ 8 վանկ։",
        sinalefaEs: "La sinalefa: Cuando una palabra termina en vocal y la siguiente comienza por vocal, normalmente se pueden contar juntas como una sola sílaba métrica. Ejemplo: Con canciones de esperanza → de + esperanza → sinalefa → de_e. Resultado: 8 sílabas métricas.",
        sinalefaArm: "Ձայնավորների միավորում․ Երբ մի բառ ավարտվում է ձայնավորով, իսկ հաջորդը սկսվում է ձայնավորով, բանաստեղծական չափի մեջ դրանք սովորաբար կարող են հաշվվել որպես մեկ վանկ։ Օրինակ՝ Con canciones de_esperanza = 8 բանաստեղծական վանկ։",
        lastWordRules: [
          { type: "Aguda", ruleEs: "+1 sílaba", ruleArm: "Ավելացնել 1 վանկ" },
          { type: "Llana", ruleEs: "No cambia", ruleArm: "Չի փոխվում" },
          { type: "Esdrújula", ruleEs: "−1 sílaba", ruleArm: "Հանել 1 վանկ" }
        ],
        agudaExampleEs: "Ejemplo: «Por el valle va un pastor». Por / el / va / lle / va_un / pas / tor = 7 + 1 = 8 sílabas. La palabra «pastor» es aguda porque lleva el acento en la última sílaba.",
        agudaExampleArm: "Օրինակ՝ Por el valle va un pastor։ Por / el / va / lle / va_un / pas / tor = 7 + 1 = 8 sílabas։ «Pastor» բառը aguda է, քանի որ շեշտը վերջին վանկի վրա է։"
      },
      rimaComparison: [
        {
          asonEs: "Coinciden solamente las vocales desde la última vocal tónica.",
          asonArm: "Համընկնում են միայն ձայնավորները՝ վերջին շեշտված ձայնավորից սկսած։",
          consEs: "Coinciden las vocales y las consonantes desde la última vocal tónica.",
          consArm: "Համընկնում են ձայնավորներն ու բաղաձայնները՝ վերջին շեշտված ձայնավորից սկսած։"
        },
        {
          asonEs: "casa – rama (a-a)",
          asonArm: "casa – rama (ձայնավորներ՝ a-a)",
          consEs: "canción – emoción (-ción)",
          consArm: "canción – emoción (-ción)"
        }
      ],
      questions: [
        {
          num: "1.",
          qEs: "¿Qué es un romance?",
          qArm: "Ի՞նչ է ռոմանսը։",
          aEs: "Es un poema formado por un número indefinido de versos octosílabos, con rima asonante en los pares y versos impares sueltos.",
          aArm: "Անորոշ քանակով ութվանկանի տողերից կազմված բանաստեղծություն է, որի զույգ տողերն ունեն ձայնավորային հանգ, իսկ կենտ տողերը չեն հանգավորվում ըստ այդ սխեմայի։"
        },
        {
          num: "2.",
          qEs: "¿Cuántas sílabas tiene cada verso del romance?",
          qArm: "Քանի՞ վանկ ունի ռոմանսի յուրաքանչյուր տողը։",
          aEs: "Ocho sílabas métricas.",
          aArm: "Ութ բանաստեղծական վանկ։"
        },
        {
          num: "3.",
          qEs: "¿Qué versos riman?",
          qArm: "Ո՞ր տողերն են հանգավորվում։",
          aEs: "Los versos pares: segundo, cuarto, sexto, octavo…",
          aArm: "Զույգ տողերը՝ երկրորդը, չորրորդը, վեցերորդը, ութերորդը և այլն։"
        },
        {
          num: "4.",
          qEs: "¿Cuál es el esquema métrico?",
          qArm: "Ո՞րն է չափական սխեման։",
          aEs: "8–, 8a, 8–, 8a, 8–, 8a…",
          aArm: "Բոլոր տողերն ութվանկանի են, իսկ զույգ տողերն ունեն նույն ձայնավորային հանգը։"
        },
        {
          num: "5.",
          qEs: "¿Todos los romances pertenecen a la literatura popular?",
          qArm: "Բոլոր ռոմանսնե՞րն են պատկանում ժողովրդական գրականությանը։",
          aEs: "No. Existen romances tradicionales de transmisión oral y romances escritos por autores conocidos.",
          aArm: "Ո՛չ։ Կան բանավոր փոխանցվող ավանդական ռոմանսներ և հայտնի հեղինակների գրած ռոմանսներ։"
        }
      ]
    },
    leyenda: {
      titleEs: "3.2. La leyenda",
      titleArm: "Լեգենդ / ավանդազրույց",
      defEs: "La leyenda es un relato tradicional relacionado con acontecimientos, personajes o lugares reales, pero que incorpora elementos fantásticos. Puede transmitir una enseñanza.",
      defArm: "Լեգենդը ավանդական պատմություն է, որը կապված է իրական իրադարձությունների, կերպարների կամ վայրերի հետ, սակայն պարունակում է երևակայական տարրեր։ Այն կարող է նաև ուսուցողական նշանակություն ունենալ։",
      textTitleEs: "Texto de ejemplo: La fuente de los deseos",
      textTitleArm: "Օրինակ՝ Ցանկությունների աղբյուրը",
      textEs: "Cuenta la tradición que, en un pequeño pueblo de montaña, existía una fuente que concedía deseos a las personas de buen corazón. Los habitantes acudían a ella no para pedir riquezas, sino para desear salud y felicidad a sus seres queridos. Desde entonces, los vecinos conservan aquella fuente como símbolo de generosidad.",
      textArm: "Ըստ ավանդության՝ մի փոքրիկ լեռնային գյուղում կար աղբյուր, որը կատարում էր բարի սիրտ ունեցող մարդկանց ցանկությունները։ Բնակիչները գնում էին այնտեղ ոչ թե հարստություն խնդրելու, այլ իրենց հարազատներին առողջություն և երջանկություն ցանկանալու համար։ Այդ օրվանից բնակիչները պահպանում են աղբյուրը՝ որպես առատաձեռնության խորհրդանիշ։",
      questions: [
        {
          qEs: "¿Qué tipo de relato imita este texto?",
          qArm: "Ի՞նչ պատմության տեսակ է նմանակում այս տեքստը։",
          aEs: "Es una leyenda porque combina un lugar reconocible con un elemento fantástico: una fuente que concede deseos.",
          aArm: "Լեգենդ է, քանի որ իրական կյանքին նման վայրը համադրվում է երևակայական տարրի հետ՝ ցանկություններ կատարող աղբյուրի։"
        },
        {
          qEs: "¿Cuál es el elemento fantástico?",
          qArm: "Ո՞րն է երևակայական տարրը։",
          aEs: "La fuente tiene el poder de conceder deseos.",
          aArm: "Աղբյուրն ունի ցանկություններ կատարելու ուժ։"
        },
        {
          qEs: "Resume el texto.",
          qArm: "Համառոտ շարադրի՛ր տեքստը։",
          aEs: "Los habitantes de un pueblo acuden a una fuente mágica para pedir felicidad para sus seres queridos. La fuente se convierte en un símbolo de generosidad.",
          aArm: "Մի գյուղի բնակիչներ այցելում են կախարդական աղբյուր՝ իրենց հարազատների համար երջանկություն խնդրելու։ Աղբյուրը դառնում է առատաձեռնության խորհրդանիշ։"
        }
      ]
    },
    cuento: {
      titleEs: "3.3. El cuento",
      titleArm: "Պատմվածք / հեքիաթ",
      defEs: "Es una narración breve, ficticia, generalmente escrita en prosa, que presenta un número reducido de personajes y un argumento sencillo.",
      defArm: "Կարճ, հորինված պատմություն է, որը սովորաբար գրված է արձակով, ունի քիչ թվով կերպարներ և պարզ սյուժե։",
      textTitleEs: "Texto de ejemplo: El pequeño regalo",
      textTitleArm: "Օրինակ՝ Փոքրիկ նվերը",
      textEs: "Un niño encontró una cartera en el parque. Aunque deseaba comprar un juguete, decidió buscar a su propietario. Cuando consiguió devolvérsela, comprendió que actuar con honestidad era más importante que cualquier regalo.",
      textArm: "Մի տղա այգում դրամապանակ գտավ։ Չնայած ցանկանում էր խաղալիք գնել, որոշեց գտնել դրամապանակի տիրոջը։ Երբ կարողացավ վերադարձնել այն, հասկացավ, որ ազնվորեն վարվելը ցանկացած նվերից ավելի կարևոր է։",
      questions: [
        {
          qEs: "¿Por qué es un cuento?",
          qArm: "Ինչո՞ւ է այն պատմվածք։",
          aEs: "Porque es una narración breve y ficticia, escrita en prosa, con pocos personajes y un argumento sencillo.",
          aArm: "Քանի որ կարճ և հորինված պատմություն է, գրված է արձակով, ունի քիչ կերպարներ և պարզ սյուժե։"
        },
        {
          qEs: "¿Cuál es el tema principal?",
          qArm: "Ո՞րն է հիմնական թեման։",
          aEs: "La honestidad.",
          aArm: "Ազնվությունը։"
        },
        {
          qEs: "¿Todos los cuentos pertenecen a la literatura popular?",
          qArm: "Բոլոր պատմվածքնե՞րն են ժողովրդական գրականություն։",
          aEs: "No. Hay cuentos populares de tradición oral y cuentos literarios de autor conocido.",
          aArm: "Ո՛չ։ Կան բանավոր ավանդույթի ժողովրդական հեքիաթներ և հայտնի հեղինակների գրած պատմվածքներ։"
        }
      ]
    },
    mito: {
      titleEs: "3.4. El mito",
      titleArm: "Առասպել",
      defEs: "Es una narración tradicional de carácter maravilloso, protagonizada generalmente por dioses, héroes o seres sobrenaturales, que busca explicar el origen del mundo, de los elementos naturales o de determinadas costumbres.",
      defArm: "Հրաշապատում բնույթի ավանդական պատմություն է, որի գլխավոր կերպարները սովորաբար աստվածներ, հերոսներ կամ գերբնական էակներ են։ Այն փորձում է բացատրել աշխարհի, բնական երևույթների կամ որոշ սովորույթների ծագումը։",
      textTitleEs: "Texto de ejemplo: El nacimiento de las estrellas",
      textTitleArm: "Օրինակ՝ Աստղերի ծնունդը",
      textEs: "Según una antigua historia imaginaria, la diosa de la noche colocó pequeñas luces en el cielo para que los viajeros nunca se sintieran solos. Así nacieron las estrellas, que desde entonces acompañan a quienes caminan bajo la oscuridad.",
      textArm: "Ըստ մի հորինված հին պատմության՝ գիշերվա աստվածուհին երկնքում փոքրիկ լույսեր տեղադրեց, որպեսզի ճանապարհորդները երբեք իրենց միայնակ չզգան։ Այդպես ծնվեցին աստղերը, որոնք այդ օրվանից ուղեկցում են մթության մեջ քայլող մարդկանց։",
      questions: [
        {
          qEs: "¿Por qué tiene las características de un mito?",
          qArm: "Ինչո՞ւ ունի առասպելի հատկանիշներ։",
          aEs: "Porque aparece una diosa y se intenta explicar el origen de un elemento natural: las estrellas.",
          aArm: "Քանի որ այնտեղ կա աստվածուհի, և պատմությունը փորձում է բացատրել բնական երևույթի՝ աստղերի ծագումը։"
        },
        {
          qEs: "¿Quién es el personaje sobrenatural?",
          qArm: "Ո՞վ է գերբնական կերպարը։",
          aEs: "La diosa de la noche.",
          aArm: "Գիշերվա աստվածուհին։"
        }
      ]
    },
    comparisonSummary: [
      { tipo: "Romance", keyEs: "Octosílabos", arm: "Ութվանկանի տողեր" },
      { tipo: "Leyenda", keyEs: "Realidad + fantasía", arm: "Իրականության և երևակայության համադրում" },
      { tipo: "Cuento", keyEs: "Narración breve", arm: "Կարճ պատմություն" },
      { tipo: "Mito", keyEs: "Origen + dioses", arm: "Ծագման բացատրություն և աստվածներ" }
    ],
    disclaimerEs: "Los textos anteriores son ejemplos creados para practicar, no relatos tradicionales auténticos.",
    disclaimerArm: "Վերոնշյալ տեքստերը հատուկ կազմված ուսումնական օրինակներ են, ոչ թե իսկական ժողովրդական ավանդություններ։"
  },

  lenguajeLiterario: {
    titleEs: "4. El lenguaje literario",
    titleArm: "Գրական լեզու",
    defEs: "El lenguaje literario o poético es una forma de expresión estética y emocional que utiliza las palabras de manera artística para captar la atención del lector y transmitir pensamientos, sentimientos y emociones.",
    defArm: "Գրական կամ բանաստեղծական լեզուն գեղագիտական և զգացմունքային արտահայտման ձև է, որն օգտագործում է բառերը գեղարվեստական ձևով՝ ընթերցողի ուշադրությունը գրավելու և մտքեր ու զգացմունքներ փոխանցելու համար։",
    features: [
      { es: "Finalidad estética", arm: "Գեղագիտական նպատակ" },
      { es: "Expresión de emociones", arm: "Զգացմունքների արտահայտում" },
      { es: "Uso de figuras literarias", arm: "Գրական արտահայտչամիջոցների կիրառում" },
      { es: "Rima y musicalidad", arm: "Հանգ և երաժշտականություն" },
      { es: "Vocabulario expresivo", arm: "Արտահայտիչ բառապաշար" },
      { es: "Sintaxis poco habitual", arm: "Ոչ սովորական շարադասություն" },
      { es: "Importancia de la forma del mensaje", arm: "Հաղորդագրության ձևի կարևորություն" },
      { es: "Uso del sentido figurado", arm: "Փոխաբերական իմաստի կիրառում" }
    ],
    cotidianoVsLiterario: [
      { cotEs: "Ha salido el sol.", cotArm: "Արևը դուրս է եկել։", litEs: "El sol ha despertado.", litArm: "Արևն արթնացել է։" },
      { cotEs: "Estoy muy feliz.", cotArm: "Ես շատ ուրախ եմ։", litEs: "Mi corazón baila de alegría.", litArm: "Սիրտս ուրախությունից պարում է։" },
      { cotEs: "Hace viento.", cotArm: "Քամի է։", litEs: "El viento susurra entre los árboles.", litArm: "Քամին շշնջում է ծառերի միջև։" },
      { cotEs: "Tiene los ojos brillantes.", cotArm: "Նա փայլուն աչքեր ունի։", litEs: "Sus ojos son dos luceros.", litArm: "Նրա աչքերը երկու պայծառ աստղ են։" },
      { cotEs: "Ha pasado mucho tiempo.", cotArm: "Շատ ժամանակ է անցել։", litEs: "El tiempo ha volado.", litArm: "Ժամանակը թռել է։" }
    ],
    prosaVerso: {
      prosaTitleEs: "PROSA",
      prosaTitleArm: "ԱՐՁԱԿ",
      prosaExEs: "Aquella mañana, María abrió la ventana y contempló las flores del jardín. El aroma de la primavera le recordó su infancia.",
      prosaExArm: "Այդ առավոտ Մարիան բացեց պատուհանը և դիտեց այգու ծաղիկները։ Գարնան բույրը նրան հիշեցրեց իր մանկությունը։",
      prosaDescEs: "Frases y párrafos. Sin una medida métrica obligatoria.",
      prosaDescArm: "Նախադասություններ և պարբերություններ։ Պարտադիր բանաստեղծական չափ չկա։",
      versoTitleEs: "VERSO",
      versoTitleArm: "ՉԱՓԱԾՈ",
      versoExEs: "La mañana se ilumina,\nlas flores vuelven a hablar,\ny una suave melodía\nme invita de nuevo a soñar.",
      versoExArm: "Առավոտը լուսավորվում է,\nծաղիկները կրկին խոսում են,\nև մի մեղմ մեղեդի\nինձ նորից հրավիրում է երազել։",
      versoDescEs: "Versos, ritmo y posible rima.",
      versoDescArm: "Բանաստեղծական տողեր, ռիթմ և հնարավոր հանգ։"
    },
    questions: [
      {
        num: "1.",
        qEs: "¿Cuál es la finalidad del lenguaje literario?",
        qArm: "Ո՞րն է գրական լեզվի նպատակը։",
        aEs: "Crear belleza mediante las palabras, captar la atención del lector y transmitir emociones.",
        aArm: "Բառերի միջոցով գեղեցկություն ստեղծել, գրավել ընթերցողի ուշադրությունը և փոխանցել զգացմունքներ։"
      },
      {
        num: "2.",
        qEs: "¿En qué se diferencia el lenguaje literario del lenguaje cotidiano?",
        qArm: "Ինչո՞վ է գրական լեզուն տարբերվում առօրյա լեզվից։",
        aEs: "El lenguaje literario presta especial atención a la forma del mensaje y utiliza recursos expresivos como las figuras literarias, la rima y la musicalidad.",
        aArm: "Գրական լեզուն առանձնահատուկ ուշադրություն է դարձնում հաղորդագրության ձևին և օգտագործում է արտահայտչամիջոցներ, ինչպիսիք են գրական հնարները, հանգը և երաժշտականությունը։"
      },
      {
        num: "3.",
        qEs: "¿De qué dos maneras pueden escribirse los textos literarios?",
        qArm: "Ի՞նչ երկու ձևով կարող են գրվել գրական տեքստերը։",
        aEs: "En prosa y en verso.",
        aArm: "Արձակով և չափածո։"
      },
      {
        num: "4.",
        qEs: "¿Todas las obras literarias tienen rima?",
        qArm: "Բոլոր գրական ստեղծագործություննե՞րն ունեն հանգ։",
        aEs: "No. Los textos en prosa no necesitan rima y también existen poemas sin rima.",
        aArm: "Ո՛չ։ Արձակ տեքստերում հանգը պարտադիր չէ, և կան նաև առանց հանգի բանաստեղծություններ։"
      },
      {
        num: "5.",
        qEs: "¿Dirías que «Las estrellas sonreían desde el cielo» tiene lenguaje literario? Justifica.",
        qArm: "Կասեի՞ր, որ «Աստղերը ժպտում էին երկնքից» արտահայտությունը գրական լեզվի օրինակ է։ Հիմնավորի՛ր։",
        aEs: "Sí, porque emplea una personificación al atribuir a las estrellas una acción humana: sonreír.",
        aArm: "Այո՛, քանի որ օգտագործվում է անձնավորում՝ աստղերին վերագրելով մարդկային գործողություն՝ ժպտալ։"
      }
    ]
  },

  otherExamQuestions: {
    titleEs: "6. Otros tipos de preguntas del examen",
    titleArm: "Քննության այլ հնարավոր հարցեր",
    noteEs: "Estas son preguntas adicionales de preparación sobre los mismos temas, no las preguntas confirmadas del próximo examen.",
    noteArm: "Սրանք լրացուցիչ պատրաստության հարցեր են նույն թեմաների շրջանակում, ոչ թե հաջորդ քննության հաստատված հարցերը։",
    items: [
      {
        num: "1.",
        qEs: "¿Cuál es la diferencia entre el autor y el narrador?",
        qArm: "Ո՞րն է հեղինակի և պատմողի տարբերությունը։",
        aEs: "El autor es la persona real que escribe la obra. El narrador es la voz que cuenta la historia.",
        aArm: "Հեղինակն իրական անձն է, որը գրում է ստեղծագործությունը։ Պատմողն այն ձայնն է, որը պատմում է պատմությունը։"
      },
      {
        num: "2.",
        qEs: "¿Qué es un narrador protagonista?",
        qArm: "Ի՞նչ է գլխավոր հերոս-պատմողը։",
        aEs: "Es el personaje principal que cuenta su propia historia en primera persona.",
        aArm: "Գլխավոր կերպարն է, որն առաջին դեմքով պատմում է իր սեփական պատմությունը։"
      },
      {
        num: "3.",
        qEs: "¿Qué es un narrador omnisciente?",
        qArm: "Ի՞նչ է ամենագետ պատմողը։",
        aEs: "Es un narrador que conoce los acontecimientos, los pensamientos y los sentimientos de los personajes.",
        aArm: "Պատմող է, որը գիտի իրադարձությունները, կերպարների մտքերն ու զգացմունքները։"
      },
      {
        num: "4.",
        qEs: "¿Qué diferencia hay entre la prosa y el verso?",
        qArm: "Ո՞րն է արձակի և չափածոյի տարբերությունը։",
        aEs: "La prosa se organiza generalmente en frases y párrafos. El verso se organiza en líneas poéticas y puede seguir un ritmo y una medida determinados.",
        aArm: "Արձակը հիմնականում կազմված է նախադասություններից և պարբերություններից։ Չափածոն կազմված է բանաստեղծական տողերից և կարող է ունենալ որոշակի ռիթմ ու չափ։"
      },
      {
        num: "5.",
        qEs: "¿Qué es una estrofa?",
        qArm: "Ի՞նչ է բանաստեղծական տունը։",
        aEs: "Es un conjunto de versos.",
        aArm: "Բանաստեղծական տողերի խումբ է։"
      },
      {
        num: "6.",
        qEs: "¿Qué es el lenguaje literario?",
        qArm: "Ի՞նչ է գրական լեզուն։",
        aEs: "Es un uso artístico y expresivo del lenguaje que busca transmitir ideas, emociones y sensaciones mediante las palabras.",
        aArm: "Լեզվի գեղարվեստական և արտահայտիչ կիրառումն է, որի նպատակն է բառերի միջոցով փոխանցել մտքեր, զգացմունքներ և զգացողություններ։"
      },
      {
        num: "7.",
        qEs: "¿Qué es el sentido literal?",
        qArm: "Ի՞նչ է ուղիղ իմաստը։",
        aEs: "Es el significado directo de las palabras. Ejemplo: La niña abrió la puerta.",
        aArm: "Բառերի ուղղակի նշանակությունն է։ Օրինակ՝ աղջիկը բացեց դուռը։"
      },
      {
        num: "8.",
        qEs: "¿Qué es el sentido figurado?",
        qArm: "Ի՞նչ է փոխաբերական իմաստը։",
        aEs: "Es un significado diferente del habitual que se utiliza de manera expresiva. Ejemplo: La niña tiene un corazón de oro.",
        aArm: "Բառերի սովորական իմաստից տարբերվող արտահայտիչ իմաստն է։ Օրինակ՝ աղջիկը ոսկե սիրտ ունի, այսինքն՝ շատ բարի է։"
      },
      {
        num: "9.",
        qEs: "¿Qué diferencia hay entre el tema y el resumen?",
        qArm: "Ո՞րն է թեմայի և համառոտ շարադրանքի տարբերությունը։",
        aEs: "El tema expresa la idea principal en pocas palabras. El resumen recoge las ideas y los acontecimientos principales en varias frases.",
        aArm: "Թեման մի քանի բառով արտահայտում է հիմնական գաղափարը։ Համառոտ շարադրանքը մի քանի նախադասությամբ ներկայացնում է հիմնական մտքերն ու իրադարձությունները։"
      },
      {
        num: "10.",
        qEs: "¿Qué diferencia hay entre el diálogo y el monólogo?",
        qArm: "Ո՞րն է երկխոսության և մենախոսության տարբերությունը։",
        aEs: "En el diálogo intervienen dos o más interlocutores. En el monólogo habla una sola persona.",
        aArm: "Երկխոսությանը մասնակցում են երկու կամ ավելի զրուցակիցներ։ Մենախոսության ժամանակ խոսում է մեկ անձ։"
      },
      {
        num: "11.",
        qEs: "¿Qué son los recursos fónicos, morfosintácticos y semánticos?",
        qArm: "Ի՞նչ են հնչյունական, ձևաբանական-շարահյուսական և իմաստային արտահայտչամիջոցները։",
        aTable: [
          { typeEs: "Fónicos", typeArm: "Հնչյունական", expEs: "Juegan con los sonidos.", expArm: "Խաղում են հնչյունների հետ։", ex: "Aliteración" },
          { typeEs: "Morfosintácticos", typeArm: "Ձևաբանական-շարահյուսական", expEs: "Juegan con la repetición o el orden de las palabras.", expArm: "Խաղում են բառերի կրկնության կամ դասավորության հետ։", ex: "Anáfora, hipérbaton" },
          { typeEs: "Semánticos", typeArm: "Իմաստային", expEs: "Juegan con el significado de las palabras.", expArm: "Խաղում են բառերի իմաստի հետ։", ex: "Metáfora, hipérbole" }
        ]
      }
    ]
  },

  plantillas: {
    titleEs: "7. Plantillas para memorizar antes del examen",
    titleArm: "Պատրաստի պատասխաններ՝ քննությունից առաջ հիշելու համար",
    introEs: "El estudiante puede memorizar las siguientes estructuras de frases y adaptarlas al texto durante el examen.",
    introArm: "Սովորողը կարող է հիշել հետևյալ նախադասությունների կառուցվածքը և քննության ընթացքում հարմարեցնել տվյալ տեքստին։",
    rows: [
      { qEs: "Resume el texto.", qArm: "Համառոտ շարադրի՛ր տեքստը։", mEs: "El texto narra la historia de… Después… Finalmente…", mArm: "Տեքստը պատմում է … պատմությունը։ Հետո… Վերջում…" },
      { qEs: "¿Cuál es el tema?", qArm: "Ո՞րն է թեման։", mEs: "El tema principal del texto es…", mArm: "Տեքստի հիմնական թեման է…" },
      { qEs: "¿Es literatura culta?", qArm: "Հեղինակայի՞ն գրականություն է։", mEs: "Pertenece a la literatura culta porque es una creación individual escrita.", mArm: "Պատկանում է հեղինակային գրականությանը, քանի որ անհատական գրավոր ստեղծագործություն է։" },
      { qEs: "¿Es literatura popular?", qArm: "Ժողովրդակա՞ն գրականություն է։", mEs: "Pertenece a la literatura popular porque procede de la tradición oral y su autor es generalmente desconocido.", mArm: "Պատկանում է ժողովրդական գրականությանը, քանի որ բխում է բանավոր ավանդույթից, և հեղինակը սովորաբար անհայտ է։" },
      { qEs: "¿Es narrativo?", qArm: "Պատմողակա՞ն է։", mEs: "Pertenece al género narrativo porque un narrador cuenta una historia.", mArm: "Պատկանում է պատմողական ժանրին, քանի որ պատմողը պատմություն է պատմում։" },
      { qEs: "¿Es lírico?", qArm: "Քնարակա՞ն է։", mEs: "Pertenece al género lírico porque expresa sentimientos y emociones.", mArm: "Պատկանում է քնարական ժանրին, քանի որ արտահայտում է զգացմունքներ և ապրումներ։" },
      { qEs: "¿Es teatral?", qArm: "Դրամատիկակա՞ն է։", mEs: "Pertenece al género teatral porque presenta diálogos y acotaciones.", mArm: "Պատկանում է դրամատիկական ժանրին, քանի որ պարունակում է երկխոսություններ և բեմական ցուցումներ։" },
      { qEs: "¿Tiene lenguaje literario?", qArm: "Ունի՞ գրական լեզու։", mEs: "Sí, porque utiliza un lenguaje expresivo y figuras literarias.", mArm: "Այո՛, քանի որ օգտագործում է արտահայտիչ լեզու և գրական արտահայտչամիջոցներ։" },
      { qEs: "¿Qué significa la expresión?", qArm: "Ի՞նչ է նշանակում արտահայտությունը։", mEs: "Esta expresión significa que…", mArm: "Այս արտահայտությունը նշանակում է, որ…" },
      { qEs: "¿Es una metáfora?", qArm: "Փոխաբերությո՞ւն է։", mEs: "Es una metáfora porque se identifica… con…", mArm: "Փոխաբերություն է, քանի որ … նույնացվում է … հետ։" },
      { qEs: "¿Es una personificación?", qArm: "Անձնավորո՞ւմ է։", mEs: "Es una personificación porque se atribuye una acción humana a…", mArm: "Անձնավորում է, քանի որ մարդկային գործողություն է վերագրվում …-ին։" },
      { qEs: "¿Es una hipérbole?", qArm: "Չափազանցությո՞ւն է։", mEs: "Es una hipérbole porque se exagera la realidad.", mArm: "Չափազանցություն է, քանի որ իրականությունը չափազանցվում է։" }
    ],
    goldenRuleEs: "La regla más importante para el examen: cuando la pregunta dice «Justifica tu respuesta con ejemplos del texto», no basta con indicar la respuesta correcta. También es necesario escribir el motivo y añadir un ejemplo sacado del propio texto.",
    goldenRuleArm: "Ամենակարևոր կանոնը քննության համար․ երբ հարցում գրված է «Justifica tu respuesta con ejemplos del texto», բավարար չէ միայն նշել ճիշտ պատասխանը։ Անհրաժեշտ է նաև գրել պատճառը և բերել օրինակ հենց տեքստից։",
    wrongExEs: "Es un texto narrativo.",
    wrongExArm: "Պատմողական տեքստ է։ (Բավարար չէ, քանի որ հիմնավորում և օրինակ չկա։)",
    rightExEs: "Pertenece al género narrativo porque hay un narrador en primera persona que cuenta una historia. Por ejemplo, «Recuerdo aquella mañana».",
    rightExArm: "Պատկանում է պատմողական ժանրին, քանի որ կա առաջին դեմքով պատմող, որը պատմություն է պատմում։ Օրինակ՝ «Հիշում եմ այն առավոտը»։",
    formulaEs: "Respuesta + Porque + Ejemplo del texto",
    formulaArm: "Պատասխան + Հիմնավորում + Օրինակ տեքստից"
  },

  imprescindible: {
    titleEs: "11. Lo imprescindible antes del examen",
    titleArm: "Ամենակարևորը, որը պետք է հիշել քննությունից առաջ",
    rows: [
      { askEs: "Literatura popular", askArm: "Ժողովրդական գրականություն", remEs: "Anónima, oral, tradición, modificaciones.", remArm: "Անհայտ հեղինակ, բանավոր, ավանդույթ, փոփոխություններ։" },
      { askEs: "Literatura culta", askArm: "Հեղինակային գրականություն", remEs: "Autor conocido, escrita, planificada.", remArm: "Հայտնի հեղինակ, գրավոր, նախապես մտածված։" },
      { askEs: "Romance", askArm: "Ռոմանս", remEs: "8 sílabas, rima asonante en los pares.", remArm: "8 վանկ, ձայնավորային հանգ զույգ տողերում։" },
      { askEs: "Leyenda", askArm: "Լեգենդ", remEs: "Realidad y fantasía.", remArm: "Իրականություն և երևակայություն։" },
      { askEs: "Mito", askArm: "Առասպել", remEs: "Dioses, héroes, origen del mundo o la naturaleza.", remArm: "Աստվածներ, հերոսներ, աշխարհի կամ բնության ծագում։" },
      { askEs: "Cuento", askArm: "Պատմվածք / հեքիաթ", remEs: "Narración breve, pocos personajes.", remArm: "Կարճ պատմություն, քիչ կերպարներ։" },
      { askEs: "Narrativa", askArm: "Պատմողական ժանր", remEs: "Narrador, personajes, acontecimientos.", remArm: "Պատմող, կերպարներ, իրադարձություններ։" },
      { askEs: "Lírica", askArm: "Քնարական ժանր", remEs: "Sentimientos, voz poética, ritmo.", remArm: "Զգացմունքներ, բանաստեղծական ձայն, ռիթմ։" },
      { askEs: "Teatro", askArm: "Դրամատիկական ժանր", remEs: "Diálogos, acotaciones, representación.", remArm: "Երկխոսություններ, բեմական ցուցումներ, բեմադրություն։" },
      { askEs: "Lenguaje literario", askArm: "Գրական լեզու", remEs: "Belleza, expresividad, recursos literarios.", remArm: "Գեղեցկություն, արտահայտչականություն, գրական հնարներ։" },
      { askEs: "Resumen", askArm: "Համառոտ շարադրանք", remEs: "Ideas principales, palabras propias, preferentemente presente, sin opiniones.", remArm: "Հիմնական մտքեր, սեփական բառեր, նախընտրելի է ներկա ժամանակ, առանց կարծիքի։" },
      { askEs: "Justificación", askArm: "Հիմնավորում", remEs: "Respuesta + porque + ejemplo.", remArm: "Պատասխան + քանի որ + օրինակ։" }
    ],
    threeStructures: [
      {
        num: "1.",
        labelEs: "Para identificar el género",
        labelArm: "Ժանրը որոշելու համար",
        es: "Este texto pertenece al género… porque… Por ejemplo…",
        arm: "Այս տեքստը պատկանում է … ժանրին, քանի որ …։ Օրինակ՝ …։"
      },
      {
        num: "2.",
        labelEs: "Para identificar la figura literaria",
        labelArm: "Գրական արտահայտչամիջոցը որոշելու համար",
        es: "Se trata de una… porque el autor utiliza…",
        arm: "Սա … է, քանի որ հեղինակն օգտագործում է …։"
      },
      {
        num: "3.",
        labelEs: "Para explicar el significado de una expresión",
        labelArm: "Արտահայտության իմաստը բացատրելու համար",
        es: "Esta expresión significa que…",
        arm: "Այս արտահայտությունը նշանակում է, որ …։"
      }
    ],
    closingEs: "Si el estudiante recuerda estas estructuras, comprende todas las definiciones y sabe justificar cada respuesta con un ejemplo, resolverá con mucha más facilidad las actividades del examen sobre los temas del cuaderno.",
    closingArm: "Եթե աշակերտը հիշի այս կառուցվածքները, հասկանա բոլոր սահմանումները և կարողանա յուրաքանչյուր պատասխանը հիմնավորել օրինակով, նա շատ ավելի հեշտ կկատարի տետրում ներկայացված թեմաներով քննության առաջադրանքները։"
  }
};

// PART: Figuras literarias (Reference table, 3 levels deep-dive, 13 ejercicios, 12-question test)
export const FIGURAS_DATA = {
  introNoteEs: "En el examen es necesario no solo indicar el nombre de la figura literaria, sino también saber justificar la respuesta.",
  introNoteArm: "Քննության ժամանակ անհրաժեշտ է ոչ միայն նշել գրական արտահայտչամիջոցի անունը, այլև կարողանալ հիմնավորել պատասխանը։",
  quickTable: [
    { figEs: "Metáfora", figArm: "Փոխաբերություն", recEs: "Se identifica una realidad con otra.", recArm: "Մի երևույթը նույնացվում է մեկ ուրիշի հետ։" },
    { figEs: "Símil", figArm: "Համեմատություն", recEs: "Se comparan dos elementos, normalmente con «como».", recArm: "Երկու երևույթ համեմատվում են։" },
    { figEs: "Personificación", figArm: "Անձնավորում", recEs: "Se atribuyen cualidades humanas a algo no humano.", recArm: "Ոչ մարդկային երևույթին տրվում են մարդկային հատկանիշներ։" },
    { figEs: "Hipérbole", figArm: "Չափազանցություն", recEs: "Se exagera la realidad.", recArm: "Իրականությունը չափազանցվում է։" },
    { figEs: "Hipérbaton", figArm: "Շարադասության շրջում", recEs: "Se altera el orden habitual de las palabras.", recArm: "Փոխվում է բառերի սովորական դասավորությունը։" },
    { figEs: "Antítesis", figArm: "Հակադրություն", recEs: "Se contraponen ideas opuestas.", recArm: "Հակադիր գաղափարներ են ներկայացվում։" },
    { figEs: "Paradoja", figArm: "Պարադոքս", recEs: "Se presenta una contradicción aparente.", recArm: "Ներկայացվում է թվացյալ հակասություն։" },
    { figEs: "Anáfora", figArm: "Անաֆորա", recEs: "Se repiten palabras al principio.", recArm: "Բառերը կրկնվում են սկզբում։" },
    { figEs: "Polisíndeton", figArm: "Բազմաշաղկապություն", recEs: "Se repiten las conjunciones.", recArm: "Կրկնվում են շաղկապները։" },
    { figEs: "Asíndeton", figArm: "Անշաղկապություն", recEs: "Se eliminan las conjunciones.", recArm: "Բաց են թողնվում շաղկապները։" },
    { figEs: "Sinestesia", figArm: "Զգայախառնում", recEs: "Se mezclan sensaciones de distintos sentidos.", recArm: "Միախառնվում են տարբեր զգայարանների զգացողությունները։" },
    { figEs: "Aliteración", figArm: "Բաղաձայնույթ", recEs: "Se repiten sonidos.", recArm: "Կրկնվում են հնչյունները։" },
    { figEs: "Epanadiplosis", figArm: "Սկզբնավերջյան կրկնություն", recEs: "Se repite una palabra al principio y al final.", recArm: "Բառը կրկնվում է սկզբում և վերջում։" }
  ],

  threeLevelsNoteEs: "Según la clasificación del cuaderno, las figuras literarias se estudian en tres niveles. Para el examen mantenemos aquí la clasificación del cuaderno. En otros manuales, la epanadiplosis puede incluirse entre las figuras sintácticas de repetición. En el apartado semántico, además de la metáfora, se incluyen las figuras adicionales necesarias para el examen anterior.",
  threeLevelsNoteArm: "Ըստ տետրում ներկայացված դասակարգման՝ գրական արտահայտչամիջոցներն ուսումնասիրվում են երեք մակարդակով։ Քննության համար այստեղ պահպանում ենք տետրի դասակարգումը։ Այլ դասագրքերում epanadiplosis-ը կարող է դասվել շարահյուսական կրկնության արտահայտչամիջոցների շարքին։ Իմաստային բաժնում փոխաբերությունից բացի ներառված են նաև նախորդ քննության համար անհրաժեշտ լրացուցիչ արտահայտչամիջոցները։",

  levelsOverview: [
    { nameEs: "Nivel fónico", nameArm: "Հնչյունական", items: ["Aliteración", "Onomatopeya", "Paronomasia", "Epanadiplosis"] },
    { nameEs: "Nivel morfosintáctico", nameArm: "Ձևաբանական-շարահյուսական", items: ["Hipérbaton", "Anáfora", "Asíndeton", "Polisíndeton", "Enumeración", "Pleonasmo"] },
    { nameEs: "Nivel semántico", nameArm: "Իմաստային", items: ["Metáfora", "Símil", "Hipérbole", "Personificación", "Antítesis", "Paradoja", "Sinestesia"] }
  ],

  nivelFonico: {
    titleEs: "6. Nivel fónico",
    titleArm: "Հնչյունական մակարդակ",
    figures: [
      {
        code: "6.1.",
        nameEs: "Aliteración",
        nameArm: "Հնչյունների կրկնություն",
        defEs: "Repetición intencionada de uno o varios sonidos iguales o semejantes en una frase o en varios versos.",
        defArm: "Միևնույն կամ նման հնչյունների միտումնավոր կրկնություն նախադասության կամ մի քանի բանաստեղծական տողերի մեջ։",
        examples: [
          { es: "Suave susurro de la selva.", arm: "Անտառի մեղմ շշուկը։" },
          { es: "Mi mamá me mima.", arm: "Մայրիկս ինձ երես է տալիս։" },
          { es: "Tres tristes tigres tragaban trigo.", arm: "Երեք տխուր վագր ցորեն էին կուլ տալիս։" }
        ],
        qa: {
          qEs: "¿Qué figura literaria aparece en «Suave susurro de la selva»?",
          qArm: "Ի՞նչ գրական արտահայտչամիջոց է կիրառված «Suave susurro de la selva» արտահայտության մեջ։",
          aEs: "Aliteración, porque se repite el sonido /s/.",
          aArm: "Հնչյունների կրկնություն, քանի որ կրկնվում է /s/ հնչյունը։"
        }
      },
      {
        code: "6.2.",
        nameEs: "Onomatopeya",
        nameArm: "Ձայնանմանություն",
        defEs: "Utilización de palabras que imitan sonidos reales.",
        defArm: "Իրական ձայներն ընդօրինակող բառերի օգտագործում։",
        tableRows: [
          { es: "Tic, tac, tic, tac.", arm: "Ժամացույցի ձայն" },
          { es: "Miau, miau.", arm: "Կատվի մլավոց" },
          { es: "Guau, guau.", arm: "Շան հաչոց" },
          { es: "Pío, pío.", arm: "Թռչունի ծլվլոց" },
          { es: "Toc, toc.", arm: "Դուռը թակելու ձայն" },
          { es: "¡Pum!", arm: "Հարվածի ձայն" }
        ],
        qa: {
          qEs: "¿Qué figura literaria aparece en «El reloj hacía tic-tac»?",
          qArm: "Ի՞նչ գրական արտահայտչամիջոց կա «El reloj hacía tic-tac» նախադասության մեջ։",
          aEs: "Onomatopeya, porque «tic-tac» imita el sonido del reloj.",
          aArm: "Ձայնանմանություն, քանի որ «tic-tac»-ն ընդօրինակում է ժամացույցի ձայնը։"
        }
      },
      {
        code: "6.3.",
        nameEs: "Paronomasia",
        nameArm: "Նմանահունչ բառերի գործածություն",
        defEs: "Utilización de palabras próximas entre sí que tienen sonidos parecidos, pero significados diferentes.",
        defArm: "Նման հնչողություն, սակայն տարբեր նշանակություն ունեցող բառերի գործածություն միմյանց մոտ։",
        examples: [
          { es: "Vendado que me has vendido.", arm: "Աչքերս կապած՝ դու ինձ վաճառեցիր (vendado / vendido)։" },
          { es: "El erizo se eriza.", arm: "Ոզնին փշաքաղվում է (erizo / eriza)։" },
          { es: "Entre casado y cansado solo hay una letra de diferencia.", arm: "Ամուսնացած (casado) և հոգնած (cansado) բառերի միջև ընդամենը մեկ տառի տարբերություն կա։" },
          { es: "El que parte y reparte se queda con la mejor parte.", arm: "Ով բաժանում և վերաբաժանում է, վերցնում է լավագույն բաժինը (parte / reparte)։" }
        ],
        qa: {
          qEs: "¿Por qué «casado y cansado» es una paronomasia?",
          qArm: "Ինչո՞ւ է «casado y cansado» արտահայտությունը նմանահունչ բառերի գործածություն (paronomasia)։",
          aEs: "Porque son palabras con sonidos semejantes, pero significados diferentes.",
          aArm: "Քանի որ դրանք նման հնչողություն, բայց տարբեր իմաստ ունեցող բառեր են։"
        }
      },
      {
        code: "6.4.",
        nameEs: "Epanadiplosis",
        nameArm: "Սկզբնավերջյան կրկնություն",
        defEs: "Repetición de una misma palabra al principio y al final de un verso o una frase.",
        defArm: "Միևնույն բառի կրկնություն նախադասության կամ բանաստեղծական տողի սկզբում և վերջում։",
        highlightExample: { es: "Verde que te quiero verde.", arm: "Կանաչ, որքան սիրում եմ քեզ, կանաչ։ (Նույն բառը սկզբում և վերջում։)" },
        examples: [
          { es: "Sueña, mientras puedas, sueña.", arm: "Երազի՛ր, քանի դեռ կարող ես, երազի՛ր։" },
          { es: "Vive, con alegría, vive.", arm: "Ապրի՛ր ուրախությամբ, ապրի՛ր։" },
          { es: "Lejos de mi casa, lejos.", arm: "Հեռու իմ տնից, հեռու։" }
        ],
        qa: {
          qEs: "¿Por qué es una epanadiplosis?",
          qArm: "Ինչո՞ւ է դա սկզբնավերջյան կրկնություն (epanadiplosis)։",
          aEs: "Porque se repite la misma palabra al principio y al final de la frase.",
          aArm: "Քանի որ նույն բառը կրկնվում է նախադասության սկզբում և վերջում։"
        }
      }
    ]
  },

  nivelMorfosintactico: {
    titleEs: "7. Nivel morfosintáctico",
    titleArm: "Ձևաբանական-շարահյուսական մակարդակ",
    figures: [
      {
        code: "7.1.",
        nameEs: "Hipérbaton",
        nameArm: "Շարադասության շրջում",
        defEs: "Alteración del orden gramatical habitual de las palabras.",
        defArm: "Բառերի սովորական քերականական դասավորության փոփոխություն։",
        pairTable: {
          leftHeaderEs: "Orden alterado",
          leftHeaderArm: "Փոփոխված",
          rightHeaderEs: "Orden habitual",
          rightHeaderArm: "Սովորական",
          rows: [
            { left: "Del jardín las flores recogió María.", right: "María recogió las flores del jardín.", arm: "Այգուց ծաղիկները հավաքեց Մարիան → Մարիան հավաքեց այգու ծաղիկները։" },
            { left: "De la montaña el aire respiraba.", right: "Respiraba el aire de la montaña.", arm: "Լեռան օդը շնչում էր → Շնչում էր լեռան օդը։" },
            { left: "Hermosa era aquella mañana.", right: "Aquella mañana era hermosa.", arm: "Գեղեցիկ էր այն առավոտը → Այն առավոտը գեղեցիկ էր։" }
          ]
        },
        qa: {
          qEs: "¿Qué figura literaria se utiliza en «Del jardín las flores recogió María»?",
          qArm: "Ի՞նչ գրական արտահայտչամիջոց է կիրառված «Del jardín las flores recogió María» նախադասության մեջ։",
          aEs: "Hipérbaton, porque se altera el orden habitual de las palabras.",
          aArm: "Շարադասության շրջում, քանի որ փոխվում է բառերի սովորական դասավորությունը։"
        }
      },
      {
        code: "7.2.",
        nameEs: "Anáfora",
        nameArm: "Սկզբնային կրկնություն",
        defEs: "Repetición de una palabra o un grupo de palabras al comienzo de varios versos o frases consecutivos.",
        defArm: "Միևնույն բառի կամ բառախմբի կրկնություն մի քանի հաջորդական տողերի կամ նախադասությունների սկզբում։",
        highlightExample: { es: "Quiero aprender.\nQuiero viajar.\nQuiero descubrir el mundo.", arm: "Ուզում եմ սովորել։\nՈւզում եմ ճանապարհորդել։\nՈւզում եմ բացահայտել աշխարհը։" },
        qa: {
          qEs: "¿Cómo justificar este ejemplo de anáfora?",
          qArm: "Ինչպե՞ս հիմնավորել անաֆորայի այս օրինակը։",
          aEs: "Es una anáfora porque se repite la palabra «quiero» al comienzo de varias frases.",
          aArm: "Անաֆորա է, քանի որ «quiero» բառը կրկնվում է մի քանի նախադասությունների սկզբում։"
        }
      },
      {
        code: "7.3.",
        nameEs: "Asíndeton",
        nameArm: "Անշաղկապություն",
        defEs: "Omisión de las conjunciones entre los elementos de una enumeración.",
        defArm: "Թվարկվող տարրերի միջև շաղկապների բացթողում։",
        highlightExample: { es: "Corre, salta, juega, ríe, disfruta.", arm: "Վազում է, ցատկում, խաղում, ծիծաղում, վայելում։" },
        qa: {
          qEs: "¿Por qué es un asíndeton?",
          qArm: "Ինչո՞ւ է դա անշաղկապություն։",
          aEs: "Es un asíndeton porque se omiten las conjunciones entre los elementos enumerados.",
          aArm: "Անշաղկապություն է, քանի որ թվարկված տարրերի միջև բաց են թողնված շաղկապները։"
        }
      },
      {
        code: "7.4.",
        nameEs: "Polisíndeton",
        nameArm: "Բազմաշաղկապություն",
        defEs: "Repetición expresiva de una conjunción o nexo.",
        defArm: "Շաղկապի միտումնավոր, բազմակի կրկնություն՝ արտահայտչականության նպատակով։",
        highlightExample: { es: "Y ríe, y canta, y baila, y sueña.", arm: "Եվ ծիծաղում է, և երգում, և պարում, և երազում։" },
        qa: {
          qEs: "¿Por qué es un polisíndeton?",
          qArm: "Ինչո՞ւ է դա բազմաշաղկապություն։",
          aEs: "Es un polisíndeton porque se repite la conjunción «y» más veces de lo habitual.",
          aArm: "Բազմաշաղկապություն է, քանի որ «y» շաղկապը սովորականից ավելի շատ անգամ է կրկնվում։"
        }
      },
      {
        code: "7.5.",
        nameEs: "Enumeración",
        nameArm: "Թվարկում",
        defEs: "Sucesión de palabras o elementos que presentan una serie de ideas, objetos o características.",
        defArm: "Բառերի կամ տարրերի հաջորդականություն, որը ներկայացնում է առարկաների, գաղափարների կամ հատկանիշների շարք։",
        highlightExample: { es: "En el jardín había rosas, margaritas, tulipanes y claveles.", arm: "Այգում կային վարդեր, երիցուկներ, կակաչներ և մեխակներ։" },
        qa: {
          qEs: "¿Por qué es una enumeración?",
          qArm: "Ինչո՞ւ է դա թվարկում։",
          aEs: "Es una enumeración porque se presenta una serie de flores.",
          aArm: "Թվարկում է, քանի որ ներկայացվում է ծաղիկների շարք։"
        },
        extraTable: {
          titleEs: "Diferencia entre enumeración, asíndeton y polisíndeton",
          titleArm: "Թվարկման, անշաղկապության և բազմաշաղկապության տարբերությունը",
          rows: [
            { es: "Compré pan, leche y queso.", figEs: "Enumeración", arm: "Թվարկում (սովորական)" },
            { es: "Compré pan, leche, queso, fruta.", figEs: "Enumeración con asíndeton", arm: "Թվարկում՝ անշաղկապությամբ" },
            { es: "Compré pan y leche y queso y fruta.", figEs: "Enumeración con polisíndeton", arm: "Թվարկում՝ բազմաշաղկապությամբ" }
          ],
          noteEs: "Recuerda: una misma frase puede contener a la vez enumeración y asíndeton o polisíndeton.",
          noteArm: "Հիշի՛ր․ միևնույն նախադասությունը կարող է միաժամանակ պարունակել թվարկում և անշաղկապություն կամ բազմաշաղկապություն։"
        }
      },
      {
        code: "7.6.",
        nameEs: "Pleonasmo",
        nameArm: "Ավելաբանություն",
        defEs: "Utilización de palabras innecesarias para el significado básico de una expresión, pero que pueden aportar énfasis o expresividad.",
        defArm: "Արտահայտության հիմնական իմաստի համար ավելորդ բառերի օգտագործում, որոնք կարող են ուժեղացնել արտահայտչականությունը։",
        tableRows: [
          { es: "Lo vi con mis propios ojos.", arm: "Տեսա իմ սեփական աչքերով։" },
          { es: "Salió fuera.", arm: "Դուրս եկավ դեպի դուրս։" },
          { es: "Subió arriba.", arm: "Բարձրացավ վերև։" },
          { es: "Volvió a repetirlo.", arm: "Նորից կրկնեց այն։" },
          { es: "Lo escuché con mis propios oídos.", arm: "Լսեցի իմ սեփական ականջներով։" }
        ],
        qa: {
          qEs: "¿Qué figura aparece en «Lo vi con mis propios ojos»?",
          qArm: "Ի՞նչ գրական արտահայտչամիջոց է կիրառված «Lo vi con mis propios ojos» արտահայտության մեջ։",
          aEs: "Pleonasmo, porque «con mis propios ojos» refuerza una información que ya está contenida en el verbo «ver».",
          aArm: "Ավելաբանություն է, քանի որ «իմ սեփական աչքերով» արտահայտությունն ուժեղացնում է այն իմաստը, որն արդեն կա «տեսնել» բայի մեջ։"
        }
      }
    ],
    differencesTable: {
      titleEs: "Diferencias importantes",
      titleArm: "Կարևոր տարբերություններ",
      rows: [
        { fig: "Aliteración", es: "Sonidos", arm: "Հնչյուններ" },
        { fig: "Paronomasia", es: "Palabras de sonidos parecidos", arm: "Նմանահունչ բառեր" },
        { fig: "Anáfora", es: "Palabras al principio", arm: "Բառեր սկզբում" },
        { fig: "Epanadiplosis", es: "La misma palabra al principio y al final", arm: "Նույն բառը սկզբում և վերջում" },
        { fig: "Polisíndeton", es: "Conjunciones", arm: "Շաղկապներ" },
        { fig: "Asíndeton", es: "Se eliminan conjunciones", arm: "Շաղկապները բաց են թողնվում" },
        { fig: "Hipérbaton", es: "Orden de las palabras", arm: "Բառերի դասավորություն" },
        { fig: "Pleonasmo", es: "Información redundante", arm: "Ավելորդ տեղեկություն" }
      ]
    }
  },

  nivelSemantico: {
    titleEs: "8. Nivel semántico",
    titleArm: "Իմաստային մակարդակ",
    metafora: {
      code: "8.1.",
      nameEs: "Metáfora",
      nameArm: "Փոխաբերություն",
      defEs: "Identificación de un elemento real (A) con otro elemento figurado (B), debido a que existe alguna semejanza entre ellos.",
      defArm: "Իրական տարրի (A) նույնացում մեկ այլ՝ փոխաբերական տարրի (B) հետ՝ նրանց միջև գոյություն ունեցող նմանության հիման վրա։",
      typesNoteEs: "Esto es especialmente importante porque en el cuaderno se destacan las tres estructuras de la metáfora: A es B, B y B de A.",
      typesNoteArm: "Սա հատկապես կարևոր է, քանի որ տետրում առանձնացված են փոխաբերության երեք կառուցվածքները՝ A es B, B, B de A։",
      threeTypes: [
        {
          label: "TIPO 1 · A es B",
          descEs: "Aparecen el elemento real y el figurado.",
          descArm: "Առկա են և՛ իրական, և՛ փոխաբերական տարրերը։",
          exEs: "Tus ojos son estrellas.",
          exArm: "Քո աչքերն աստղեր են։"
        },
        {
          label: "TIPO 2 · B (Metáfora pura)",
          descEs: "Solo aparece el elemento figurado. El elemento real está oculto.",
          descArm: "Առկա է միայն փոխաբերական տարրը։ Իրական տարրը թաքնված է։",
          exEs: "Dos luceros brillaban en su rostro.",
          exArm: "Նրա դեմքին երկու պայծառ աստղ էին փայլում։ (Իրականում խոսքը աչքերի մասին է։)"
        },
        {
          label: "TIPO 3 · B de A",
          descEs: "El elemento figurado se une al real mediante la preposición «de».",
          descArm: "Փոխաբերական տարրը «de» նախդիրով միանում է իրական տարրին։",
          exEs: "Las perlas de tus dientes.",
          exArm: "Քո ատամների մարգարիտները։"
        }
      ],
      moreExamples: [
        { expEs: "Tus ojos son estrellas.", expArm: "Քո աչքերն աստղեր են։", a: "Ojos", b: "Estrellas", tipo: "A es B" },
        { expEs: "Tu voz es música.", expArm: "Քո ձայնը երաժշտություն է։", a: "Voz", b: "Música", tipo: "A es B" },
        { expEs: "La vida es un viaje.", expArm: "Կյանքը ճանապարհորդություն է։", a: "Vida", b: "Viaje", tipo: "A es B" },
        { expEs: "Dos luceros brillaban en su rostro.", expArm: "Նրա դեմքին երկու լուսատու աստղ էին փայլում։", a: "Ojos (oculto)", b: "Luceros", tipo: "B" },
        { expEs: "Las perlas de tus dientes.", expArm: "Քո ատամների մարգարիտները։", a: "Dientes", b: "Perlas", tipo: "B de A" },
        { expEs: "El fuego de una pasión.", expArm: "Կրքի կրակը։", a: "Pasión", b: "Fuego", tipo: "B de A" },
        { expEs: "El oro de tu cabello.", expArm: "Քո մազերի ոսկին։", a: "Cabello", b: "Oro", tipo: "B de A" }
      ],
      questions: [
        {
          num: "1.",
          qEs: "¿Qué tipo de metáfora es «Tu voz es música»?",
          qArm: "Փոխաբերության ո՞ր տեսակն է «Tu voz es música» արտահայտությունը։",
          aEs: "A es B, porque aparecen tanto el elemento real, la voz, como el figurado, la música.",
          aArm: "A es B, քանի որ առկա են և՛ իրական տարրը՝ ձայնը, և՛ փոխաբերականը՝ երաժշտությունը։"
        },
        {
          num: "2.",
          qEs: "¿Qué tipo de metáfora es «El oro de tu cabello»?",
          qArm: "Փոխաբերության ո՞ր տեսակն է «El oro de tu cabello» արտահայտությունը։",
          aEs: "B de A, porque el elemento figurado «oro» se relaciona con el real «cabello» mediante la preposición «de».",
          aArm: "B de A, քանի որ փոխաբերական «ոսկի» տարրը «de» նախդիրով կապվում է իրական «մազեր» տարրի հետ։"
        },
        {
          num: "3.",
          qEs: "¿Qué significa «La vida es un viaje»?",
          qArm: "Ի՞նչ է նշանակում «La vida es un viaje» արտահայտությունը։",
          aEs: "Significa que la vida está formada por diferentes etapas, experiencias y descubrimientos.",
          aArm: "Նշանակում է, որ կյանքը բաղկացած է տարբեր փուլերից, փորձառություններից և բացահայտումներից։"
        }
      ]
    },
    otherSemantic: [
      {
        code: "8.2.",
        nameEs: "Símil o comparación",
        nameArm: "Համեմատություն",
        defEs: "Comparación entre dos elementos que presentan alguna semejanza, normalmente mediante palabras como «como», «parece» o «igual que».",
        defArm: "Նմանություն ունեցող երկու տարրերի համեմատություն՝ սովորաբար «ինչպես», «նման» և այլ համեմատական բառերի միջոցով։",
        pairTable: {
          leftHeaderEs: "Metáfora",
          leftHeaderArm: "Փոխաբերություն",
          rightHeaderEs: "Símil",
          rightHeaderArm: "Համեմատություն",
          rows: [
            { left: "Tus ojos son estrellas.", right: "Tus ojos brillan como estrellas.", arm: "Քո աչքերն աստղեր են → Քո աչքերը փայլում են ինչպես աստղեր։" },
            { left: "Tu piel es seda.", right: "Tu piel es suave como la seda.", arm: "Քո մաշկը մետաքս է → Քո մաշկը փափուկ է ինչպես մետաքսը։" },
            { left: "Su voz es música.", right: "Su voz suena como música.", arm: "Նրա ձայնը երաժշտություն է → Նրա ձայնը հնչում է ինչպես երաժշտություն։" }
          ]
        },
        qa: {
          qEs: "¿Cómo justificar un símil en el examen?",
          qArm: "Ինչպե՞ս հիմնավորել համեմատությունը քննության ժամանակ։",
          aEs: "Es un símil porque se comparan dos elementos mediante la palabra «como».",
          aArm: "Համեմատություն է, քանի որ երկու տարր համեմատվում են «como» բառի միջոցով։"
        }
      },
      {
        code: "8.3.",
        nameEs: "Personificación",
        nameArm: "Անձնավորում",
        defEs: "Atribución de cualidades o acciones humanas a animales, objetos o elementos de la naturaleza.",
        defArm: "Մարդկային հատկանիշների կամ գործողությունների վերագրում կենդանիներին, առարկաներին կամ բնության երևույթներին։",
        examples: [
          { es: "El viento susurraba.", arm: "Քամին շշնջում էր։" },
          { es: "La luna me sonreía.", arm: "Լուսինն ինձ ժպտում էր։" },
          { es: "El reloj me gritaba.", arm: "Ժամացույցը գոռում էր ինձ վրա։" },
          { es: "Las flores bailaban.", arm: "Ծաղիկները պարում էին։" }
        ],
        qa: {
          qEs: "¿Cómo justificar «El viento susurraba»?",
          qArm: "Ինչպե՞ս հիմնավորել «El viento susurraba» արտահայտությունը։",
          aEs: "Es una personificación porque se atribuye al viento una acción humana: susurrar.",
          aArm: "Անձնավորում է, քանի որ քամուն վերագրվում է մարդկային գործողություն՝ շշնջալ։"
        }
      },
      {
        code: "8.4.",
        nameEs: "Hipérbole",
        nameArm: "Չափազանցություն",
        defEs: "Exageración intencionada de la realidad.",
        defArm: "Իրականության միտումնավոր չափազանցում։",
        examples: [
          { es: "Tengo tanta hambre que me comería una montaña.", arm: "Այնքան քաղցած եմ, որ մի ամբողջ լեռ կուտեի։" },
          { es: "Te lo he dicho mil veces.", arm: "Քեզ հազար անգամ ասել եմ։" },
          { es: "Me muero de la risa.", arm: "Ծիծաղից մեռնում եմ։" },
          { es: "Lloró un río de lágrimas.", arm: "Նա արցունքների մի ամբողջ գետ թափեց։" }
        ],
        qa: {
          qEs: "¿Cómo justificar una hipérbole?",
          qArm: "Ինչպե՞ս հիմնավորել չափազանցությունը։",
          aEs: "Es una hipérbole porque se exagera la realidad.",
          aArm: "Չափազանցություն է, քանի որ իրականությունը չափազանցվում է։"
        }
      },
      {
        code: "8.5.",
        nameEs: "Antítesis",
        nameArm: "Հակադրություն",
        defEs: "Contraposición de dos palabras, pensamientos o ideas opuestas.",
        defArm: "Երկու հակադիր բառերի, մտքերի կամ գաղափարների համադրում։",
        examples: [
          { es: "Unos ríen y otros lloran.", arm: "Ոմանք ծիծաղում են, մյուսները՝ լացում։" },
          { es: "Es de día para unos y de noche para otros.", arm: "Ոմանց համար ցերեկ է, մյուսների համար՝ գիշեր։" },
          { es: "Antes éramos enemigos, ahora somos amigos.", arm: "Նախկինում թշնամիներ էինք, այժմ՝ ընկերներ։" }
        ],
        qa: {
          qEs: "¿Cómo justificar una antítesis?",
          qArm: "Ինչպե՞ս հիմնավորել հակադրությունը։",
          aEs: "Es una antítesis porque se contraponen dos ideas opuestas.",
          aArm: "Հակադրություն է, քանի որ հակադրվում են երկու հակադիր գաղափարներ։"
        }
      },
      {
        code: "8.6.",
        nameEs: "Paradoja",
        nameArm: "Պարադոքս",
        defEs: "Unión de ideas aparentemente contradictorias que pueden transmitir un significado profundo.",
        defArm: "Առերևույթ հակասող գաղափարների միավորում, որը կարող է խորքային իմաստ փոխանցել։",
        examples: [
          { es: "Menos es más.", arm: "Քիչն ավելին է։" },
          { es: "Cuanto más aprendo, más consciente soy de lo poco que sé.", arm: "Որքան շատ եմ սովորում, այնքան ավելի եմ գիտակցում, թե որքան քիչ գիտեմ։" },
          { es: "A veces hay que perder para ganar.", arm: "Երբեմն պետք է պարտվել՝ հաղթելու համար։" }
        ],
        pairTable: {
          leftHeaderEs: "Antítesis",
          leftHeaderArm: "Հակադրություն",
          rightHeaderEs: "Paradoja",
          rightHeaderArm: "Պարադոքս",
          rows: [
            { left: "Contraste entre ideas opuestas.", right: "Contradicción aparente con un significado.", arm: "Հակադիր գաղափարների համադրում ↔ Թվացյալ հակասություն, որն իմաստ ունի։" },
            { left: "Unos llegan, otros se van.", right: "Menos es más.", arm: "Ոմանք գալիս են, մյուսները՝ գնում ↔ Քիչն ավելին է։" }
          ]
        }
      },
      {
        code: "8.7.",
        nameEs: "Sinestesia",
        nameArm: "Զգայախառնում",
        defEs: "Asociación de sensaciones que pertenecen a diferentes sentidos.",
        defArm: "Տարբեր զգայարաններին պատկանող զգացողությունների համադրում։",
        senses: [
          { es: "Vista", arm: "Տեսողություն" },
          { es: "Oído", arm: "Լսողություն" },
          { es: "Tacto", arm: "Շոշափելիք" },
          { es: "Gusto", arm: "Համ" },
          { es: "Olfato", arm: "Հոտառություն" }
        ],
        synTable: [
          { exEs: "Una voz dulce", exArm: "Քաղցր ձայն", sensesEs: "Oído + gusto", sensesArm: "Լսողություն + համ" },
          { exEs: "Un color cálido", exArm: "Տաք գույն", sensesEs: "Vista + tacto", sensesArm: "Տեսողություն + շոշափելիք" },
          { exEs: "Una melodía aterciopelada", exArm: "Թավշյա մեղեդի", sensesEs: "Oído + tacto", sensesArm: "Լսողություն + շոշափելիք" },
          { exEs: "Un perfume dulce", exArm: "Քաղցր բույր", sensesEs: "Olfato + gusto", sensesArm: "Հոտառություն + համ" },
          { exEs: "Una luz fría", exArm: "Սառը լույս", sensesEs: "Vista + tacto", sensesArm: "Տեսողություն + շոշափելիք" }
        ],
        qa: {
          qEs: "¿Cómo justificar «Una voz dulce»?",
          qArm: "Ինչպե՞ս հիմնավորել «Una voz dulce» արտահայտությունը։",
          aEs: "Es una sinestesia porque se mezclan sensaciones relacionadas con el oído y el gusto.",
          aArm: "Զգայախառնում է, քանի որ համադրվում են լսողության և համի զգացողությունները։"
        }
      }
    ]
  },

  moreExercises13: {
    titleEs: "3. Más ejercicios de figuras literarias",
    titleArm: "Լրացուցիչ վարժություններ գրական արտահայտչամիջոցների վերաբերյալ։",
    items: [
      { es: "La luna vigilaba la ciudad.", arm: "Լուսինը հսկում էր քաղաքը։", aEs: "Personificación", aArm: "Անձնավորում" },
      { es: "Tu sonrisa ilumina mi mundo.", arm: "Քո ժպիտը լուսավորում է իմ աշխարհը։", aEs: "Metáfora", aArm: "Փոխաբերություն" },
      { es: "Corre como el viento.", arm: "Վազում է ինչպես քամին։", aEs: "Símil", aArm: "Համեմատություն" },
      { es: "Tengo una montaña de deberes.", arm: "Մի սար դասեր ունեմ։", aEs: "Hipérbole", aArm: "Չափազանցություն" },
      { es: "Hoy río, mañana lloro.", arm: "Այսօր ծիծաղում եմ, վաղը՝ լացում։", aEs: "Antítesis", aArm: "Հակադրություն" },
      { es: "Aquí sueño, aquí vivo, aquí espero.", arm: "Այստեղ երազում եմ, այստեղ ապրում եմ, այստեղ սպասում եմ։", aEs: "Anáfora", aArm: "Անաֆորա" },
      { es: "Escuché su dulce voz.", arm: "Լսեցի նրա քաղցր ձայնը։", aEs: "Sinestesia", aArm: "Զգայախառնում" },
      { es: "Ni habla, ni escucha, ni mira.", arm: "Ո՛չ խոսում է, ո՛չ լսում, ո՛չ նայում։", aEs: "Polisíndeton", aArm: "Բազմաշաղկապություն" },
      { es: "Verde que te quiero verde.", arm: "Կանաչ, որքան սիրում եմ քեզ, կանաչ։", aEs: "Epanadiplosis", aArm: "Սկզբնավերջյան կրկնություն" },
      { es: "Es tan pobre que solo tiene dinero.", arm: "Այնքան աղքատ է, որ միայն փող ունի։", aEs: "Paradoja", aArm: "Պարադոքս" },
      { es: "Compré pan, leche, queso, fruta.", arm: "Գնեցի հաց, կաթ, պանիր, միրգ։", aEs: "Asíndeton", aArm: "Անշաղկապություն" },
      { es: "Tres tristes tigres tragaban trigo.", arm: "Երեք տխուր վագր ցորեն էին կուլ տալիս։", aEs: "Aliteración", aArm: "Բաղաձայնույթ" },
      { es: "En el cielo brillaban las estrellas.", arm: "Երկնքում փայլում էին աստղերը։", aEs: "Hipérbaton", aArm: "Շարադասության շրջում" }
    ]
  },

  quiz12: [
    {
      id: 1,
      es: "1. El reloj me gritaba que llegaba tarde.",
      arm: "Ժամացույցը գոռում էր, որ ուշանում եմ։",
      options: ["Metáfora", "Personificación", "Antítesis", "Anáfora"],
      correct: 1,
      expEs: "Personificación: se atribuye al reloj la acción humana de gritar.",
      expArm: "Անձնավորում․ ժամացույցին վերագրվում է գոռալու մարդկային գործողություն։"
    },
    {
      id: 2,
      es: "2. Tus dientes son perlas.",
      arm: "Քո ատամները մարգարիտներ են։",
      options: ["Metáfora", "Símil", "Hipérbole", "Hipérbaton"],
      correct: 0,
      expEs: "Metáfora (A es B): se identifican los dientes con las perlas.",
      expArm: "Փոխաբերություն (A es B)․ ատամները նույնացվում են մարգարիտների հետ։"
    },
    {
      id: 3,
      es: "3. He leído este libro un millón de veces.",
      arm: "Այս գիրքը միլիոն անգամ եմ կարդացել։",
      options: ["Paradoja", "Sinestesia", "Hipérbole", "Anáfora"],
      correct: 2,
      expEs: "Hipérbole: se exagera cuántas veces se ha leído el libro.",
      expArm: "Չափազանցություն․ չափազանցվում է գիրքը կարդալու քանակը։"
    },
    {
      id: 4,
      es: "4. Era rápido como un guepardo.",
      arm: "Նա արագ էր ինչպես հեպարդը։",
      options: ["Personificación", "Símil", "Metáfora", "Antítesis"],
      correct: 1,
      expEs: "Símil: se comparan dos elementos con el nexo «como».",
      expArm: "Համեմատություն․ երկու տարր համեմատվում են «como» բառով։"
    },
    {
      id: 5,
      es: "5. Ni ríe, ni canta, ni habla, ni escucha.",
      arm: "Ո՛չ ծիծաղում է, ո՛չ երգում, ո՛չ խոսում, ո՛չ լսում։",
      options: ["Asíndeton", "Hipérbaton", "Metáfora", "Polisíndeton"],
      correct: 3,
      expEs: "Polisíndeton: se repite expresivamente la conjunción «ni».",
      expArm: "Բազմաշաղկապություն․ բազմիցս կրկնվում է «ni» շաղկապը։"
    },
    {
      id: 6,
      es: "6. Solo sé que no sé nada.",
      arm: "Գիտեմ միայն, որ ոչինչ չգիտեմ։",
      options: ["Paradoja", "Personificación", "Aliteración", "Símil"],
      correct: 0,
      expEs: "Paradoja: contradicción aparente que encierra una reflexión profunda.",
      expArm: "Պարադոքս․ թվացյալ հակասություն, որը խորը իմաստ ունի։"
    },
    {
      id: 7,
      es: "7. De verdes hojas se cubrió el jardín.",
      arm: "Կանաչ տերևներով պատվեց այգին։",
      options: ["Anáfora", "Hipérbaton", "Hipérbole", "Metáfora"],
      correct: 1,
      expEs: "Hipérbaton: se altera el orden habitual («El jardín se cubrió de verdes hojas»).",
      expArm: "Շարադասության շրջում․ փոխված է բառերի սովորական դասավորությունը։"
    },
    {
      id: 8,
      es: "8. Escuché una voz dulce.",
      arm: "Քաղցր ձայն լսեցի։",
      options: ["Sinestesia", "Antítesis", "Símil", "Anáfora"],
      correct: 0,
      expEs: "Sinestesia: se combinan dos sentidos distintos (oído y gusto).",
      expArm: "Զգայախառնում․ համադրվում են լսողության և համի զգայարանները։"
    },
    {
      id: 9,
      es: "9. Unos ríen, otros lloran.",
      arm: "Ոմանք ծիծաղում են, մյուսները՝ լացում։",
      options: ["Paradoja", "Antítesis", "Metáfora", "Hipérbaton"],
      correct: 1,
      expEs: "Antítesis: se contraponen dos acciones opuestas (reír y llorar).",
      expArm: "Հակադրություն․ հակադրվում են երկու հակադիր գործողություններ։"
    },
    {
      id: 10,
      es: "10. Aquí vivo, aquí sueño, aquí espero.",
      arm: "Այստեղ ապրում եմ, այստեղ երազում եմ, այստեղ սպասում եմ։",
      options: ["Anáfora", "Símil", "Asíndeton", "Sinestesia"],
      correct: 0,
      expEs: "Anáfora: se repite la palabra «aquí» al comienzo de cada frase.",
      expArm: "Անաֆորա․ «aquí» բառը կրկնվում է յուրաքանչյուր նախադասության սկզբում։"
    },
    {
      id: 11,
      es: "11. Compré libros, lápices, cuadernos, carpetas.",
      arm: "Գնեցի գրքեր, մատիտներ, տետրեր, թղթապանակներ։",
      options: ["Polisíndeton", "Asíndeton", "Paradoja", "Personificación"],
      correct: 1,
      expEs: "Asíndeton: se omiten las conjunciones entre los elementos de la enumeración.",
      expArm: "Անշաղկապություն․ թվարկման տարրերի միջև շաղկապները բաց են թողնված։"
    },
    {
      id: 12,
      es: "12. Sueña, que la vida es breve, sueña.",
      arm: "Երազի՛ր, կյանքը կարճ է, երազի՛ր։",
      options: ["Hipérbole", "Anáfora", "Epanadiplosis", "Símil"],
      correct: 2,
      expEs: "Epanadiplosis: se repite la palabra «sueña» al principio y al final.",
      expArm: "Սկզբնավերջյան կրկնություն․ «sueña» բառը կրկնվում է սկզբում և վերջում։"
    }
  ]
};

// PART: Additional exam exercises (4.1 - 4.5) + 20-question Simulacro de examen
export const EXTRA_EXERCISES_AND_SIMULACRO = {
  section4TitleEs: "4. ¿Qué otros ejercicios pueden aparecer en el examen?",
  section4TitleArm: "Ի՞նչ այլ առաջադրանքներ կարող են լինել քննության ժամանակ։",
  section4NoteRu:
    "Это дополнительные возможные задания по темам из тетради и экзамена. Точный состав следующего школьного экзамена неизвестен.",

  ex41: {
    titleEs: "4.1. Identificar el género literario",
    titleArm: "Որոշել գրական ժանրը։",
    items: [
      {
        label: "Texto A",
        textEs: "La tarde duerme tranquila,\nel cielo comienza a brillar,\ny entre las flores del campo\nmis sueños vuelven a volar.",
        textArm: "Երեկոն հանգիստ քնած է,\nերկինքը սկսում է փայլել,\nև դաշտի ծաղիկների միջև\nիմ երազանքները նորից թռչում են։",
        isVerse: true,
        aEs: "Género lírico. Expresa sentimientos, está escrito en verso y utiliza recursos literarios.",
        aArm: "Քնարական ժանր։ Արտահայտում է զգացմունքներ, գրված է չափածո և պարունակում է գրական արտահայտչամիջոցներ։"
      },
      {
        label: "Texto B",
        textEs: "Aquella mañana, Daniel encontró una carta debajo de la puerta. Al abrirla, descubrió que su mejor amigo regresaría pronto a la ciudad. Inmediatamente, comenzó a preparar una sorpresa.",
        textArm: "Այդ առավոտ Դանիելը դռան տակ նամակ գտավ։ Բացելով այն՝ պարզեց, որ իր լավագույն ընկերը շուտով վերադառնալու է քաղաք։ Նա անմիջապես սկսեց անակնկալ պատրաստել։",
        aEs: "Género narrativo. Hay un narrador, personajes y acontecimientos.",
        aArm: "Պատմողական ժանր։ Կա պատմող, կան կերպարներ և իրադարձություններ։"
      },
      {
        label: "Texto C",
        textEs: "Pablo: ¿Has preparado la sorpresa?\nClara: Sí, pero necesitamos tu ayuda.\nPablo: ¿Qué tengo que hacer?\nClara: (Sonriendo) Cierra los ojos y espera aquí.",
        textArm: "Պաբլո․ Պատրաստե՞լ ես անակնկալը։\nԿլարա․ Այո՛, բայց քո օգնության կարիքն ունենք։\nՊաբլո․ Ի՞նչ պետք է անեմ։\nԿլարա․ (Ժպտալով) Փակի՛ր աչքերդ և սպասի՛ր այստեղ։",
        isVerse: true,
        aEs: "Género teatral. Está formado por diálogos y acotaciones y está destinado a ser representado.",
        aArm: "Դրամատիկական ժանր։ Կազմված է երկխոսություններից և բեմական ցուցումներից ու նախատեսված է բեմադրման համար։"
      }
    ]
  },

  ex42: {
    titleEs: "4.2. Diferenciar la literatura culta y popular",
    titleArm: "Տարբերել հեղինակային և ժողովրդական գրականությունը։",
    tableRows: [
      { cultaEs: "Autor generalmente conocido", cultaArm: "Հեղինակը սովորաբար հայտնի է", popEs: "Autor generalmente anónimo", popArm: "Հեղինակը սովորաբար անհայտ է" },
      { cultaEs: "Transmisión principalmente escrita", cultaArm: "Հիմնականում գրավոր փոխանցում", popEs: "Tradición principalmente oral", popArm: "Հիմնականում բանավոր փոխանցում" },
      { cultaEs: "Creación individual", cultaArm: "Անհատական ստեղծագործություն", popEs: "Transmisión colectiva", popArm: "Հավաքական փոխանցում" },
      { cultaEs: "Novelas, poemas de autor", cultaArm: "Վեպեր, հեղինակային բանաստեղծություններ", popEs: "Refranes, cuentos tradicionales", popArm: "Առածներ, ժողովրդական հեքիաթներ" }
    ],
    question: {
      qEs: "¿A qué tipo de literatura pertenece el refrán «Más vale tarde que nunca»?",
      qArm: "Ո՞ր գրականության տեսակին է պատկանում «Լավ է ուշ, քան երբեք» ասացվածքը։",
      aEs: "A la literatura popular, porque es anónimo y se ha transmitido de generación en generación.",
      aArm: "Ժողովրդական գրականությանը, քանի որ հեղինակն անհայտ է, և այն փոխանցվել է սերնդեսերունդ։"
    }
  },

  ex43: {
    titleEs: "4.3. Identificar el tipo de narrador",
    titleArm: "Որոշել պատմողի տեսակը։",
    items: [
      {
        label: "Texto A",
        es: "Recuerdo que aquella mañana salí de casa con mi hermano.",
        arm: "Հիշում եմ, որ այդ առավոտ եղբորս հետ դուրս եկա տնից։",
        aEs: "Narrador en primera persona.",
        aArm: "Առաջին դեմքով պատմող։"
      },
      {
        label: "Texto B",
        es: "Alejandro salió de casa y se dirigió hacia la estación. Estaba preocupado porque no quería llegar tarde.",
        arm: "Ալեխանդրոն դուրս եկավ տնից և ուղղվեց դեպի կայարան։ Նա անհանգստացած էր, քանի որ չէր ուզում ուշանալ։",
        aEs: "Narrador omnisciente en tercera persona, porque conoce los sentimientos del personaje.",
        aArm: "Ամենագետ պատմող՝ երրորդ դեմքով, քանի որ գիտի կերպարի զգացմունքները։"
      }
    ]
  },

  ex44: {
    titleEs: "4.4. Diferenciar el sentido literal y figurado",
    titleArm: "Տարբերել ուղիղ և փոխաբերական իմաստները։",
    items: [
      { es: "Mi madre tiene un corazón de oro.", arm: "Մայրս ոսկե սիրտ ունի։", aEs: "Sentido figurado", aArm: "Փոխաբերական իմաստ" },
      { es: "La mesa está hecha de madera.", arm: "Սեղանը փայտից է պատրաստված։", aEs: "Sentido literal", aArm: "Ուղիղ իմաստ" },
      { es: "Estoy en las nubes.", arm: "Ես ամպերի մեջ եմ (ցրված եմ)։", aEs: "Sentido figurado", aArm: "Փոխաբերական իմաստ" },
      { es: "Los pájaros vuelan sobre el jardín.", arm: "Թռչունները թռչում են այգու վրայով։", aEs: "Sentido literal", aArm: "Ուղիղ իմաստ" },
      { es: "El tiempo vuela.", arm: "Ժամանակը թռչում է։", aEs: "Sentido figurado", aArm: "Փոխաբերական իմաստ" },
      { es: "La niña abrió la ventana.", arm: "Աղջիկը բացեց պատուհանը։", aEs: "Sentido literal", aArm: "Ուղիղ իմաստ" }
    ]
  },

  ex45: {
    titleEs: "4.5. Diferenciar el tema y el resumen",
    titleArm: "Տարբերել թեման և համառոտ շարադրանքը։",
    textEs: "Laura encontró un perro abandonado en la calle. Lo llevó a casa, lo alimentó y decidió cuidarlo. Con el tiempo, el perro se convirtió en su mejor compañero.",
    textArm: "Լաուրան փողոցում լքված շուն գտավ։ Նա տարավ տուն, կերակրեց և որոշեց խնամել նրան։ Ժամանակի ընթացքում շունը դարձավ նրա լավագույն ընկերը։",
    questions: [
      {
        label: "Pregunta 1",
        qEs: "¿Cuál es el tema del texto?",
        qArm: "Ո՞րն է տեքստի հիմնական թեման։",
        aEs: "La bondad y el amor hacia los animales.",
        aArm: "Բարությունն ու սերը կենդանիների նկատմամբ։"
      },
      {
        label: "Pregunta 2",
        qEs: "Resume el texto.",
        qArm: "Համառոտ շարադրի՛ր տեքստը։",
        aEs: "Laura encuentra un perro abandonado, lo cuida y acaba convirtiéndose en su mejor amiga.",
        aArm: "Լաուրան գտնում է լքված շանը, խնամում նրան և ի վերջո դառնում նրա լավագույն ընկերը։"
      }
    ]
  },

  simulacro20: [
    {
      num: 1,
      qEs: "¿Qué caracteriza a la literatura popular?",
      qArm: "Ի՞նչն է բնորոշ ժողովրդական գրականությանը։",
      options: [
        { letter: "A", es: "Autor siempre conocido", arm: "Միշտ հայտնի հեղինակ" },
        { letter: "B", es: "Transmisión oral", arm: "Բանավոր փոխանցում" },
        { letter: "C", es: "Ausencia de personajes", arm: "Կերպարների բացակայություն" },
        { letter: "D", es: "Uso exclusivo del verso", arm: "Բացառապես չափածոյի կիրառում" }
      ],
      correct: 1,
      expEs: "La literatura popular se transmite tradicionalmente de forma oral de generación en generación y suele ser anónima.",
      expArm: "Ժողովրդական գրականությունը ավանդաբար փոխանցվում է բանավոր՝ սերնդեսերունդ, և սովորաբար անհայտ հեղինակ ունի։"
    },
    {
      num: 2,
      qEs: "¿Qué caracteriza principalmente a la literatura culta?",
      qArm: "Ի՞նչն է հիմնականում բնորոշ հեղինակային գրականությանը։",
      options: [
        { letter: "A", es: "Autor conocido y elaboración escrita", arm: "Հայտնի հեղինակ և գրավոր ստեղծագործում" },
        { letter: "B", es: "Solo se transmite cantando", arm: "Փոխանցվում է միայն երգելով" },
        { letter: "C", es: "Siempre es anónima", arm: "Միշտ անհայտ հեղինակ ունի" },
        { letter: "D", es: "Nunca utiliza figuras literarias", arm: "Երբեք չի օգտագործում գրական արտահայտչամիջոցներ" }
      ],
      correct: 0,
      expEs: "La literatura culta suele tener un autor conocido, se elabora por escrito y presenta un lenguaje planificado.",
      expArm: "Հեղինակային գրականությունը սովորաբար ունի հայտնի հեղինակ, ստեղծվում է գրավոր և ունի նախապես մտածված լեզու։"
    },
    {
      num: 3,
      qEs: "¿Cómo se construye un romance?",
      qArm: "Ինչպե՞ս է կառուցվում ռոմանսը։",
      options: [
        { letter: "A", es: "Versos de once sílabas con rima consonante", arm: "Տասնմեկվանկանի տողեր՝ լիակատար հանգով" },
        { letter: "B", es: "Número indefinido de versos octosílabos con rima asonante en los pares", arm: "Անորոշ քանակով ութվանկանի տողեր՝ ձայնավորային հանգով զույգ տողերում" },
        { letter: "C", es: "Siempre tiene exactamente cuatro versos", arm: "Միշտ ունի ուղիղ չորս տող" },
        { letter: "D", es: "Es siempre un diálogo teatral", arm: "Միշտ դրամատիկական երկխոսություն է" }
      ],
      correct: 1,
      expEs: "El romance está formado por un número indefinido de versos octosílabos (8 sílabas) con rima asonante en los pares y versos impares sueltos.",
      expArm: "Ռոմանսը կազմված է անորոշ քանակով ութվանկանի տողերից՝ զույգ տողերում ձայնավորային հանգով, իսկ կենտ տողերը չեն հանգավորվում։"
    },
    {
      num: 4,
      qEs: "Si un verso termina en palabra aguda (por ejemplo, «pastor»), ¿qué ocurre al contar las sílabas?",
      qArm: "Եթե բանաստեղծական տողն ավարտվում է aguda բառով (օրինակ՝ «pastor»), ի՞նչ է տեղի ունենում վանկերը հաշվելիս։",
      options: [
        { letter: "A", es: "Se resta una sílaba (−1)", arm: "Հանվում է մեկ վանկ (−1)" },
        { letter: "B", es: "No cambia el número de sílabas", arm: "Վանկերի թիվը չի փոխվում" },
        { letter: "C", es: "Se suma una sílaba (+1)", arm: "Ավելացվում է մեկ վանկ (+1)" },
        { letter: "D", es: "Se multiplican por dos", arm: "Բազմապատկվում է երկուսով" }
      ],
      correct: 2,
      expEs: "Cuando la última palabra del verso es aguda, se suma 1 sílaba métrica (+1). Si es llana no cambia; si es esdrújula se resta 1.",
      expArm: "Երբ տողի վերջին բառը aguda է, ավելացվում է 1 վանկ (+1)։ Llana-ն չի փոխվում, իսկ esdrújula-ի դեպքում հանվում է 1 վանկ։"
    },
    {
      num: 5,
      qEs: "¿Qué es la sinalefa en métrica?",
      qArm: "Ի՞նչ է սինալեֆան (sinalefa) բանաստեղծական չափի մեջ։",
      options: [
        { letter: "A", es: "La unión de la vocal final de una palabra con la vocal inicial de la siguiente en una sola sílaba", arm: "Մի բառի վերջին ձայնավորի և հաջորդ բառի սկզբնական ձայնավորի միավորումը մեկ վանկում" },
        { letter: "B", es: "La repetición de una palabra al principio y al final", arm: "Նույն բառի կրկնությունը սկզբում և վերջում" },
        { letter: "C", es: "Un tipo de rima consonante", arm: "Լիակատար հանգի տեսակ" },
        { letter: "D", es: "Una acotación teatral", arm: "Բեմական ցուցում" }
      ],
      correct: 0,
      expEs: "La sinalefa une la vocal final de una palabra y la vocal inicial de la siguiente como una sola sílaba métrica (ejemplo: de_esperanza).",
      expArm: "Սինալեֆան միավորում է մի բառի վերջին ձայնավորը և հաջորդի առաջին ձայնավորը որպես մեկ բանաստեղծական վանկ։"
    },
    {
      num: 6,
      qEs: "¿En qué se diferencia la rima asonante de la consonante?",
      qArm: "Ինչո՞վ է ձայնավորային հանգը (asonante) տարբերվում լիակատար հանգից (consonante)։",
      options: [
        { letter: "A", es: "En la asonante solo coinciden las consonantes", arm: "Ձայնավորային հանգում համընկնում են միայն բաղաձայնները" },
        { letter: "B", es: "En la asonante solo coinciden las vocales desde la última vocal tónica", arm: "Ձայնավորային հանգում համընկնում են միայն ձայնավորները՝ վերջին շեշտված ձայնավորից սկսած" },
        { letter: "C", es: "La consonante no tiene vocales", arm: "Լիակատար հանգը ձայնավորներ չունի" },
        { letter: "D", es: "No existe ninguna diferencia", arm: "Ոչ մի տարբերություն չկա" }
      ],
      correct: 1,
      expEs: "En la rima asonante solo coinciden las vocales (casa – rama); en la consonante coinciden vocales y consonantes (canción – emoción).",
      expArm: "Ձայնավորային հանգում համընկնում են միայն ձայնավորները (casa – rama), իսկ լիակատար հանգում՝ և՛ ձայնավորները, և՛ բաղաձայնները (canción – emoción)։"
    },
    {
      num: 7,
      qEs: "¿Qué relato tradicional combina un lugar o hecho real con elementos fantásticos?",
      qArm: "Ո՞ր ավանդական պատմությունն է համադրում իրական վայրը կամ իրադարձությունը երևակայական տարրերի հետ։",
      options: [
        { letter: "A", es: "La leyenda", arm: "Լեգենդը" },
        { letter: "B", es: "El ensayo", arm: "Էսսեն" },
        { letter: "C", es: "El resumen", arm: "Համառոտ շարադրանքը" },
        { letter: "D", es: "El pleonasmo", arm: "Ավելաբանությունը" }
      ],
      correct: 0,
      expEs: "La leyenda parte de un lugar, personaje o hecho real e incorpora elementos fantásticos.",
      expArm: "Լեգենդը կապված է իրական վայրի, կերպարի կամ իրադարձության հետ և պարունակում է երևակայական տարրեր։"
    },
    {
      num: 8,
      qEs: "¿Qué relato tradicional protagonizado por dioses o héroes intenta explicar el origen del mundo o de la naturaleza?",
      qArm: "Աստվածների կամ հերոսների մասնակցությամբ ո՞ր ավանդական պատմությունն է փորձում բացատրել աշխարհի կամ բնության ծագումը։",
      options: [
        { letter: "A", es: "El cuento realista", arm: "Իրատեսական պատմվածքը" },
        { letter: "B", es: "El mito", arm: "Առասպելը" },
        { letter: "C", es: "La comedia", arm: "Կատակերգությունը" },
        { letter: "D", es: "La copla", arm: "Ժողովրդական երգատունը" }
      ],
      correct: 1,
      expEs: "El mito es una narración maravillosa protagonizada por dioses o seres sobrenaturales que explica el origen del mundo o de fenómenos naturales.",
      expArm: "Առասպելը հրաշապատում պատմություն է՝ աստվածների կամ գերբնական էակների մասնակցությամբ, որը բացատրում է աշխարհի կամ բնական երևույթների ծագումը։"
    },
    {
      num: 9,
      qEs: "¿A qué género literario pertenece una obra formada por diálogos y acotaciones destinada a ser representada?",
      qArm: "Ո՞ր գրական ժանրին է պատկանում երկխոսություններից և բեմական ցուցումներից կազմված ստեղծագործությունը, որը նախատեսված է բեմադրման համար։",
      options: [
        { letter: "A", es: "Género narrativo", arm: "Պատմողական ժանր" },
        { letter: "B", es: "Género lírico", arm: "Քնարական ժանր" },
        { letter: "C", es: "Género teatral o dramático", arm: "Դրամատիկական ժանր" },
        { letter: "D", es: "Género épico", arm: "Էպիկական ժանր" }
      ],
      correct: 2,
      expEs: "El género teatral desarrolla la acción mediante diálogos y acotaciones para ser representado ante un público.",
      expArm: "Դրամատիկական ժանրում գործողությունը զարգանում է երկխոսությունների և բեմական ցուցումների միջոցով՝ բեմում ներկայացնելու համար։"
    },
    {
      num: 10,
      qEs: "¿Cuál de los siguientes textos pertenece al género lírico?",
      qArm: "Հետևյալներից ո՞րն է պատկանում քնարական ժանրին։",
      options: [
        { letter: "A", es: "Un poema donde la voz poética expresa sus sentimientos en verso", arm: "Բանաստեղծություն, որտեղ բանաստեղծական ձայնը չափածո արտահայտում է իր զգացմունքները" },
        { letter: "B", es: "Una novela con narrador omnisciente", arm: "Ամենագետ պատմողով վեպ" },
        { letter: "C", es: "Una obra de teatro con acotaciones", arm: "Բեմական ցուցումներով թատերական ստեղծագործություն" },
        { letter: "D", es: "Una noticia periodística", arm: "Լրագրային նորություն" }
      ],
      correct: 0,
      expEs: "El género lírico expresa emociones y sentimientos mediante una voz poética, habitualmente en verso.",
      expArm: "Քնարական ժանրը բանաստեղծական ձայնի միջոցով արտահայտում է զգացմունքներ և ապրումներ՝ սովորաբար չափածո։"
    },
    {
      num: 11,
      qEs: "¿Qué figura literaria del nivel fónico aparece en «El reloj hacía tic-tac»?",
      qArm: "Հնչյունական մակարդակի ո՞ր գրական արտահայտչամիջոցն է կիրառված «El reloj hacía tic-tac» նախադասության մեջ։",
      options: [
        { letter: "A", es: "Paronomasia", arm: "Նմանահունչ բառերի գործածություն" },
        { letter: "B", es: "Onomatopeya", arm: "Ձայնանմանություն" },
        { letter: "C", es: "Anáfora", arm: "Անաֆորա" },
        { letter: "D", es: "Hipérbaton", arm: "Շարադասության շրջում" }
      ],
      correct: 1,
      expEs: "Es una onomatopeya porque «tic-tac» imita un sonido real.",
      expArm: "Ձայնանմանություն է, քանի որ «tic-tac»-ը ընդօրինակում է իրական ձայնը։"
    },
    {
      num: 12,
      qEs: "¿Qué figura literaria aparece en «Entre casado y cansado solo hay una letra»?",
      qArm: "Ի՞նչ գրական արտահայտչամիջոց կա «Entre casado y cansado solo hay una letra» նախադասության մեջ։",
      options: [
        { letter: "A", es: "Paronomasia", arm: "Նմանահունչ բառերի գործածություն (Paronomasia)" },
        { letter: "B", es: "Epanadiplosis", arm: "Սկզբնավերջյան կրկնություն" },
        { letter: "C", es: "Pleonasmo", arm: "Ավելաբանություն" },
        { letter: "D", es: "Sinestesia", arm: "Զգայախառնում" }
      ],
      correct: 0,
      expEs: "Paronomasia: uso próximo de palabras con sonidos semejantes pero significados diferentes («casado» y «cansado»).",
      expArm: "Նմանահունչ բառերի գործածություն․ «casado» և «cansado» բառերն ունեն նման հնչողություն, բայց տարբեր իմաստ։"
    },
    {
      num: 13,
      qEs: "¿Qué figura literaria es «Verde que te quiero verde»?",
      qArm: "Ի՞նչ գրական արտահայտչամիջոց է «Verde que te quiero verde» արտահայտությունը։",
      options: [
        { letter: "A", es: "Aliteración", arm: "Բաղաձայնույթ" },
        { letter: "B", es: "Asíndeton", arm: "Անշաղկապություն" },
        { letter: "C", es: "Epanadiplosis", arm: "Սկզբնավերջյան կրկնություն" },
        { letter: "D", es: "Símil", arm: "Համեմատություն" }
      ],
      correct: 2,
      expEs: "Epanadiplosis: se repite la misma palabra («verde») al principio y al final del verso.",
      expArm: "Սկզբնավերջյան կրկնություն․ նույն բառը («verde») կրկնվում է տողի սկզբում և վերջում։"
    },
    {
      num: 14,
      qEs: "¿Qué figura literaria se emplea en «Lo vi con mis propios ojos»?",
      qArm: "Ի՞նչ գրական արտահայտչամիջոց է կիրառված «Lo vi con mis propios ojos» արտահայտության մեջ։",
      options: [
        { letter: "A", es: "Hipérbaton", arm: "Շարադասության շրջում" },
        { letter: "B", es: "Pleonasmo", arm: "Ավելաբանություն" },
        { letter: "C", es: "Polisíndeton", arm: "Բազմաշաղկապություն" },
        { letter: "D", es: "Antítesis", arm: "Հակադրություն" }
      ],
      correct: 1,
      expEs: "Pleonasmo: se añade información redundante («con mis propios ojos») para dar énfasis a «ver».",
      expArm: "Ավելաբանություն․ ավելացվում է ավելորդ տեղեկություն («իմ սեփական աչքերով»)՝ շեշտադրելու համար։"
    },
    {
      num: 15,
      qEs: "¿Qué tipo de metáfora es «El oro de tu cabello»?",
      qArm: "Փոխաբերության ո՞ր տեսակն է «El oro de tu cabello» արտահայտությունը։",
      options: [
        { letter: "A", es: "Tipo 1: A es B", arm: "Տեսակ 1՝ A es B" },
        { letter: "B", es: "Tipo 2: B (metáfora pura)", arm: "Տեսակ 2՝ B (մաքուր փոխաբերություն)" },
        { letter: "C", es: "Tipo 3: B de A", arm: "Տեսակ 3՝ B de A" },
        { letter: "D", es: "No es una metáfora, es un símil", arm: "Փոխաբերություն չէ, համեմատություն է" }
      ],
      correct: 2,
      expEs: "Es una metáfora B de A: el elemento figurado «oro» (B) se une al real «cabello» (A) mediante «de».",
      expArm: "B de A տեսակի փոխաբերություն է․ փոխաբերական «ոսկի» (B) տարրը «de» նախդիրով միանում է իրական «մազեր» (A) տարրին։"
    },
    {
      num: 16,
      qEs: "¿Qué tipo de metáfora es «Dos luceros brillaban en su rostro» (refiriéndose a los ojos)?",
      qArm: "Փոխաբերության ո՞ր տեսակն է «Dos luceros brillaban en su rostro» արտահայտությունը (նկատի ունենալով աչքերը)։",
      options: [
        { letter: "A", es: "A es B", arm: "A es B" },
        { letter: "B", es: "B (metáfora pura, el elemento real está oculto)", arm: "B (մաքուր փոխաբերություն, իրական տարրը թաքնված է)" },
        { letter: "C", es: "B de A", arm: "B de A" },
        { letter: "D", es: "Personificación", arm: "Անձնավորում" }
      ],
      correct: 1,
      expEs: "Es una metáfora pura (B) porque solo aparece el término figurado («luceros») y se omite el término real («ojos»).",
      expArm: "Մաքուր փոխաբերություն է (B), քանի որ նշված է միայն փոխաբերական տարրը («լուսատու աստղեր»), իսկ իրականը («աչքեր») թաքնված է։"
    },
    {
      num: 17,
      qEs: "¿Qué sentidos se combinan en la sinestesia «Un color cálido»?",
      qArm: "Ի՞նչ զգայարաններ են համադրվում «Un color cálido» զգայախառնման մեջ։",
      options: [
        { letter: "A", es: "Oído + gusto", arm: "Լսողություն + համ" },
        { letter: "B", es: "Olfato + gusto", arm: "Հոտառություն + համ" },
        { letter: "C", es: "Vista + tacto", arm: "Տեսողություն + շոշափելիք" },
        { letter: "D", es: "Oído + olfato", arm: "Լսողություն + հոտառություն" }
      ],
      correct: 2,
      expEs: "El color se percibe por la vista y lo cálido por el tacto: vista + tacto.",
      expArm: "Գույնն ընկալվում է տեսողությամբ, իսկ տաքությունը՝ շոշափելիքով (տեսողություն + շոշափելիք)։"
    },
    {
      num: 18,
      qEs: "¿Cuál de estas frases está en sentido figurado?",
      qArm: "Հետևյալ նախադասություններից ո՞րն է փոխաբերական իմաստով։",
      options: [
        { letter: "A", es: "La mesa está hecha de madera.", arm: "Սեղանը փայտից է պատրաստված։" },
        { letter: "B", es: "Mi madre tiene un corazón de oro.", arm: "Մայրս ոսկե սիրտ ունի։" },
        { letter: "C", es: "La niña abrió la ventana.", arm: "Աղջիկը բացեց պատուհանը։" },
        { letter: "D", es: "Los pájaros vuelan sobre el jardín.", arm: "Թռչունները թռչում են այգու վրայով։" }
      ],
      correct: 1,
      expEs: "«Tener un corazón de oro» está en sentido figurado y significa ser una persona muy bondadosa.",
      expArm: "«Ոսկե սիրտ ունենալ» արտահայտությունը փոխաբերական է և նշանակում է շատ բարի լինել։"
    },
    {
      num: 19,
      qEs: "¿Qué se debe EVITAR al escribir un resumen?",
      qArm: "Ինչի՞ց պետք է խուսափել համառոտ շարադրանք գրելիս։",
      options: [
        { letter: "A", es: "Incluir la idea principal", arm: "Հիմնական գաղափարը ներառելուց" },
        { letter: "B", es: "Usar palabras propias", arm: "Սեփական բառեր օգտագործելուց" },
        { letter: "C", es: "Escribir opiniones personales como «Me ha gustado mucho el texto»", arm: "Անձնական կարծիքներ գրելուց, օրինակ՝ «Տեքստն ինձ շատ դուր եկավ»" },
        { letter: "D", es: "Utilizar conectores como «Después» o «Finalmente»", arm: "Կապակցող բառեր օգտագործելուց" }
      ],
      correct: 2,
      expEs: "Un resumen debe ser objetivo, breve y sin opiniones personales ni detalles secundarios.",
      expArm: "Համառոտ շարադրանքը պետք է լինի օբյեկտիվ, կարճ և առանց անձնական կարծիքների կամ երկրորդական մանրամասների։"
    },
    {
      num: 20,
      qEs: "¿Qué fórmula debes recordar cuando el examen pide «Justifica tu respuesta con ejemplos del texto»?",
      qArm: "Ո՞ր բանաձևը պետք է հիշել, երբ քննությունը պահանջում է «Հիմնավորի՛ր պատասխանդ տեքստի օրինակներով»։",
      options: [
        { letter: "A", es: "Solo escribir «Sí» o «No»", arm: "Միայն գրել «Այո» կամ «Ոչ»" },
        { letter: "B", es: "Respuesta + Porque + Ejemplo del texto", arm: "Պատասխան + Քանի որ + Օրինակ տեքստից" },
        { letter: "C", es: "Copiar todo el texto original", arm: "Արտագրել ամբողջ բնօրինակ տեքստը" },
        { letter: "D", es: "Escribir tu opinión personal", arm: "Գրել անձնական կարծիք" }
      ],
      correct: 1,
      expEs: "Siempre usa la estructura completa: Respuesta + Porque (justificación) + Ejemplo del texto.",
      expArm: "Միշտ օգտագործի՛ր ամբողջական կառուցվածքը՝ Պատասխան + Հիմնավորում (porque) + Օրինակ տեքստից։"
    }
  ]
};
