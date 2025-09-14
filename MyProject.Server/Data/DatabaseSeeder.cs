using MyProject.Server.Data.Quiz;

namespace MyProject.Server.Data
{
    public class DatabaseSeeder
    {
        private readonly ApplicationDbContext _context;

        public DatabaseSeeder(ApplicationDbContext context)
        {
            _context = context;
        }

        public void Seed()
        {
            var historyCourse = _context.Courses.FirstOrDefault(c => c.Name == "Історія України");
            if (historyCourse == null)
            {
                historyCourse = new Course { Name = "Історія України" };
                _context.Courses.Add(historyCourse);
                _context.SaveChanges();
            }

            var historyTopic1 = _context.Topics.FirstOrDefault(t => t.Name == "Найдавніші часи - перша половина XVI ст." && t.CourseId == historyCourse.Id);
            if (historyTopic1 == null)
            {
                historyTopic1 = new Topic
                {
                    Name = "Найдавніші часи - перша половина XVI ст.",
                    Course = historyCourse
                };
                _context.Topics.Add(historyTopic1);
                _context.SaveChanges();
            }

            var historySubtopic1 = _context.Subtopics.FirstOrDefault(s => s.Name == "Вступ до історії України" && s.TopicId == historyTopic1.Id);
            if (historySubtopic1 == null)
            {
                historySubtopic1 = new Subtopic
                {
                    Name = "Вступ до історії України",
                    Topic = historyTopic1
                };
                _context.Subtopics.Add(historySubtopic1);
                _context.SaveChanges();
            }

            var historyTestSubtopic1 = _context.Tests.FirstOrDefault(t => t.Name == "Вступ до історії України" && t.SubtopicId == historySubtopic1.Id);
            if (historyTestSubtopic1 == null)
            {
                historyTestSubtopic1 = new Test
                {
                    Name = "Вступ до історії України",
                    Subtopic = historySubtopic1
                };
                _context.Tests.Add(historyTestSubtopic1);
                _context.SaveChanges();
            }

            var historyCourseTopic1Subtopic1Question1 = _context.Questions.FirstOrDefault(q => q.Text == "Археологія — це галузь історичної науки, що вивчає" && q.TestId == historyTestSubtopic1.Id);
            if (historyCourseTopic1Subtopic1Question1 == null)
            {
                historyCourseTopic1Subtopic1Question1 = new Question
                {
                    Text = "Археологія — це галузь історичної науки, що вивчає",
                    Options = new List<string> {
                        "походження різних народів, їхню етнічну історію, розселення, побут і культуру.",
                        "архівні документи та писемні пам'ятки з метою залучення їх до наукового обігу.",
                        "історичні та етнічні типи людини, пануючі в суспільстві системи образів і уявлень.",
                        "речові (матеріальні) пам'ятки та реконструює за ними давню історію людства."
                    },
                    CorrectOption = new List<int> { 3 },
                    DifficultyRating = 1,
                    Test = historyTestSubtopic1
                };
                _context.Questions.Add(historyCourseTopic1Subtopic1Question1);
                _context.SaveChanges();
            }

            var historyCourseTopic1Subtopic1Question2 = _context.Questions.FirstOrDefault(q => q.Text == "В основу археологічної періодизації стародавньої історії України покладено" && q.TestId == historyTestSubtopic1.Id);
            if (historyCourseTopic1Subtopic1Question2 == null)
            {
                historyCourseTopic1Subtopic1Question2 = new Question
                {
                    Text = "В основу археологічної періодизації стародавньої історії України покладено",
                    Options = new List<string> {
                        "заняття первісної людини.",
                        "природно-кліматичні умови.",
                        "антропологічний тип людини.",
                        "матеріал виготовлення знарядь праці."
                    },
                    CorrectOption = new List<int> { 3 },
                    DifficultyRating = 1,
                    Test = historyTestSubtopic1
                };
                _context.Questions.Add(historyCourseTopic1Subtopic1Question2);
                _context.SaveChanges();
            }

           
            var historyCourseTopic1Subtopic1Question3 = _context.Questions.FirstOrDefault(q => q.Text == "Галузь історичної науки, що вивчає речові (матеріальні) пам’ятки шляхом розкопок і лабораторних досліджень та реконструює за ними давню історію суспільства, називається" && q.TestId == historyTestSubtopic1.Id);
            if (historyCourseTopic1Subtopic1Question3 == null)
            {
                historyCourseTopic1Subtopic1Question3 = new Question
                {
                    Text = "Галузь історичної науки, що вивчає речові (матеріальні) пам’ятки шляхом розкопок і лабораторних досліджень та реконструює за ними давню історію суспільства, називається",
                    Options = new List<string> {
                        "геральдика",
                        "археологія",
                        "топоніміка",
                        "історіографія"
                    },
                    CorrectOption = new List<int> { 1 },
                    DifficultyRating = 1,
                    Test = historyTestSubtopic1
                };
                _context.Questions.Add(historyCourseTopic1Subtopic1Question3);
                _context.SaveChanges();
            }

            var historyCourseTopic1Subtopic1Question4 = _context.Questions
                .FirstOrDefault(q => q.Text == "Які історичні джерела створюють найбільш повну картину господарського життя людей часів кам’яного віку?" && q.TestId == historyTestSubtopic1.Id);
            if (historyCourseTopic1Subtopic1Question4 == null)
            {
                historyCourseTopic1Subtopic1Question4 = new Question
                {
                    Text = "Які історичні джерела створюють найбільш повну картину господарського життя людей часів кам’яного віку?",
                    Options = new List<string> {
                        "писемні",
                        "речові",
                        "етнографічні",
                        "усні"
                    },
                    CorrectOption = new List<int> { 1 },
                    DifficultyRating = 1,
                    Test = historyTestSubtopic1
                };
                _context.Questions.Add(historyCourseTopic1Subtopic1Question4);
                _context.SaveChanges();
            }

            var historyCourseTopic1Subtopic1Question5 = _context.Questions
                .FirstOrDefault(q => q.Text == "«Археологічна культура» – це" && q.TestId == historyTestSubtopic1.Id);
            if (historyCourseTopic1Subtopic1Question5 == null)
            {
                historyCourseTopic1Subtopic1Question5 = new Question
                {
                    Text = "«Археологічна культура» – це",
                    Options = new List<string> {
                        "група споріднених археологічних пам’яток, поширених на певній території в межах певного історичного часу.",
                        "шар ґрунту, у якому під час археологічних розкопок виявлено сліди життєдіяльності людини – знаряддя праці, посуд тощо.",
                        "сукупність успадкованих сучасниками від попередніх поколінь культурних цінностей – пам’ятки архітектури, мистецтва, історії.",
                        "система археологічної періодизації культурно-історичного розвитку, що складається з трьох віків – кам’яного, бронзового та залізного."
                    },
                    CorrectOption = new List<int> { 0 },
                    DifficultyRating = 1,
                    Test = historyTestSubtopic1
                };
                _context.Questions.Add(historyCourseTopic1Subtopic1Question5);
                _context.SaveChanges();
            }

            var historyCourseTopic1Subtopic1Question6 = _context.Questions
                .FirstOrDefault(q => q.Text == "«Археологічна культура» – це..." && q.TestId == historyTestSubtopic1.Id);
            if (historyCourseTopic1Subtopic1Question6 == null)
            {
                historyCourseTopic1Subtopic1Question6 = new Question
                {
                    Text = "«Археологічна культура» – це...",
                    Options = new List<string> {
                        "комплекс подібних між собою за низкою ознак археологічних пам’яток, поширених на певній території в межах певного історичного часу.",
                        "шар ґрунту на місці давніх поселень, у якому під час розкопок археологами виявлено предмети матеріальної культури, сліди господарювання людини.",
                        "сукупність матеріальних цінностей, створених певною культурою відповідно до рівня розвитку окремого народу чи окремого регіону.",
                        "система археологічної періодизації культурно-історичного поступу, що послідовно фіксує найважливіші матеріальні зрушення в розвитку людства."
                    },
                    CorrectOption = new List<int> { 0 },
                    DifficultyRating = 1000,
                    Test = historyTestSubtopic1
                };
                _context.Questions.Add(historyCourseTopic1Subtopic1Question6);
                _context.SaveChanges();
            }

            var historyCourseTopic1Subtopic1Question7 = _context.Questions
                .FirstOrDefault(q => q.Text == "Які основні фактори впливали на формування археологічних культур " +
                "на території України в стародавні часи?" && q.TestId == historyTestSubtopic1.Id);
            if (historyCourseTopic1Subtopic1Question7 == null)
            {
                historyCourseTopic1Subtopic1Question7 = new Question
                {
                    Text = "Які основні фактори впливали на формування археологічних культур на території України в стародавні часи?",
                    Options = new List<string> {
                        "кліматичні зміни, міграції населення, розвиток технологій.",
                        "війни між племенами, культурна ізоляція, релігійні переконання.",
                        "торговельні відносини, колонізація, державне управління.",
                        "розвиток писемності, соціальна стратифікація, централізація влади."
                    },
                    CorrectOption = new List<int> { 0 },
                    DifficultyRating = 1000,
                    Test = historyTestSubtopic1
                };
                _context.Questions.Add(historyCourseTopic1Subtopic1Question7);
                _context.SaveChanges();
            }

            var historyCourseTopic1Subtopic1Question8 = _context.Questions
                .FirstOrDefault(q => q.Text == "Яким був головний критерій поділу періодів за археологічною класифікацією?" && q.TestId == historyTestSubtopic1.Id);
            if (historyCourseTopic1Subtopic1Question8 == null)
            {
                historyCourseTopic1Subtopic1Question8 = new Question
                {
                    Text = "Яким був головний критерій поділу періодів за археологічною класифікацією?",
                    Options = new List<string> {
                        "тип господарської діяльності населення.",
                        "домінуючі природно-кліматичні умови.",
                        "основний матеріал для виготовлення знарядь праці.",
                        "рівень політичного розвитку суспільства."
                    },
                    CorrectOption = new List<int> { 2 },
                    DifficultyRating = 1100,
                    Test = historyTestSubtopic1
                };
                _context.Questions.Add(historyCourseTopic1Subtopic1Question8);
                _context.SaveChanges();
            }

                var historyCourseTopic1Subtopic1Question9 = _context.Questions
                    .FirstOrDefault(q => q.Text == "Чому археологічні культури не завжди збігаються з етнічними спільнотами?" && q.TestId == historyTestSubtopic1.Id);
            if (historyCourseTopic1Subtopic1Question9 == null)
            {
                historyCourseTopic1Subtopic1Question9 = new Question
                {
                    Text = "Чому археологічні культури не завжди збігаються з етнічними спільнотами?",
                    Options = new List<string> {
                        "оскільки археологічні культури визначаються за матеріальними залишками, а не за мовними чи етнічними ознаками.",
                        "тому що стародавні народи не залишили жодних свідчень про свою етнічну ідентичність.",
                        "через те, що всі археологічні культури були створені однією цивілізацією.",
                        "бо археологічні культури штучно створені істориками для пояснення минулого."
                    },
                    CorrectOption = new List<int> { 0 },
                    DifficultyRating = 1060,
                    Test = historyTestSubtopic1
                };
                _context.Questions.Add(historyCourseTopic1Subtopic1Question9);
                _context.SaveChanges();
            }

            var historyCourseTopic1Subtopic1Question10 = _context.Questions
                .FirstOrDefault(q => q.Text == "Яким чином археологи встановлюють взаємозв’язки між різними археологічними культурами?" && q.TestId == historyTestSubtopic1.Id);
            if (historyCourseTopic1Subtopic1Question10 == null)
            {
                historyCourseTopic1Subtopic1Question10 = new Question
                {
                    Text = "Яким чином археологи встановлюють взаємозв’язки між різними археологічними культурами?",
                    Options = new List<string> {
                        "через аналіз писемних джерел і документів.",
                        "вивчаючи спільні елементи матеріальної культури, поховальні обряди та технології виготовлення знарядь.",
                        "використовуючи сучасні технології картографії та штучний інтелект.",
                        "аналізуючи генетичні зразки з давніх поховань."
                    },
                    CorrectOption = new List<int> { 1 },
                    DifficultyRating = 1100,
                    Test = historyTestSubtopic1
                };
                _context.Questions.Add(historyCourseTopic1Subtopic1Question10);
                _context.SaveChanges();
            }

            var historySubtopic2 = _context.Subtopics
                .FirstOrDefault(s => s.Name == "Стародавня історія України" && s.TopicId == historyTopic1.Id);
            if(historySubtopic2 == null)
            {
                historySubtopic2 = new Subtopic
                {
                    Name = "Стародавня історія України",
                    Topic = historyTopic1
                };
                _context.Subtopics.Add(historySubtopic2);
                _context.SaveChanges();
            }
            
            var historyTestSubtopic2 = _context.Tests.FirstOrDefault(t => t.Name == "Стародавня історія України" && t.SubtopicId == historySubtopic2.Id);
            if (historyTestSubtopic2 == null)
            {
                historyTestSubtopic2 = new Test
                {
                    Name = "Стародавня історія України",
                    Subtopic = historySubtopic2
                };
                _context.Tests.Add(historyTestSubtopic2);
                _context.SaveChanges();
            }

            var questions = new List<Question>
            {
                new Question
                {
                    Text = "Поява першого керамічного посуду - це характерна риса епохи",
                    Options = new List<string> {
                        "палеоліту.",
                        "мезоліту.",
                        "енеоліту.",
                        "неоліту."
                    },
                    CorrectOption = new List<int> { 3 },
                    DifficultyRating = 1,
                    Test = historyTestSubtopic2
                },
                new Question
                {
                    Text = "В основу археологічної періодизації стародавньої історії України покладено",
                    Options = new List<string> {
                        "заняття первісної людини.",
                        "природно-кліматичні умови.",
                        "антропологічний тип людини.",
                        "матеріал виготовлення знарядь праці."
                    },
                    CorrectOption = new List<int> { 3 },
                    DifficultyRating = 1,
                    Test = historyTestSubtopic2
                },
                new Question
                {
                    Text = "Освоєння нового матеріалу для виготовлення знарядь праці — міді, утвердження відтворюючих форм господарювання — це характерні риси розвитку людського суспільства в епоху",
                    Options = new List<string> {
                        "палеоліту.",
                        "мезоліту.",
                        "неоліту.",
                        "енеоліту."
                    },
                    CorrectOption = new List<int> { 1 },
                    DifficultyRating = 1,
                    Test = historyTestSubtopic2
                },
                new Question
                {
                    Text = "Перехід від привласнюючого господарства до відтворюючого — це характерна риса розвитку людського суспільства в епоху",
                    Options = new List<string> {
                        "палеоліту",
                        "мезоліту",
                        "неоліту",
                        "енеоліту"
                    },
                    CorrectOption = new List<int> { 2 },
                    DifficultyRating = 1,
                    Test = historyTestSubtopic2
                },
                new Question
                {
                    Text = "Найдавніший, за писемними джерелами, народ Північного Причорномор’я — це",
                    Options = new List<string> {
                        "гуни.",
                        "скіфи.",
                        "сармати.",
                        "кіммерійці."
                    },
                    CorrectOption = new List<int> { 3 },
                    DifficultyRating = 1,
                    Test = historyTestSubtopic2
                },
                new Question
                {
                    Text = "У яку історико-археологічну добу людиною винайдено знаряддя праці, що зображені на рисунку?",
                    Picture = Path.Combine(AppContext.BaseDirectory, "Data", "Pictures", "historyAncient.jpg"),
                    Options = new List<string> {
                        "палеоліт",
                        "мезоліт",
                        "неоліт",
                        "бронзовий вік"
                    },
                    CorrectOption = new List<int> { 2 },
                    DifficultyRating = 1,
                    Test = historyTestSubtopic2
                },
                new Question
                {
                    Text = "Які найголовніші причини грецької колонізації Північного Причорномор’я та Криму в VІІI–VІ ст. до н. е.?",
                    Options = new List<string> {
                        "суспільно-політичні",
                        "культурно-ідеологічні",
                        "соціально-економічні",
                        "воєнно-стратегічні"
                    },
                    CorrectOption = new List<int> { 2 },
                    DifficultyRating = 1,
                    Test = historyTestSubtopic2
                },
                new Question
                {
                    Text = "У яку історико-археологічну добу людиною винайдено знаряддя праці, що зображені на рисунку? Вкажіть.",
                    Picture = Path.Combine(AppContext.BaseDirectory, "Data", "Pictures", "historyAncient2.jpg"),
                    Options = new List<string> {
                        "палеоліт",
                        "мезоліт",
                        "неоліт",
                        "бронзовий вік"
                    },
                    CorrectOption = new List<int> { 1 },
                    DifficultyRating = 1050,
                    Test = historyTestSubtopic2
                },
                new Question
                {
                    Text = "На якому етапі розвитку первісного суспільства на українських землях уперше з’являються наскельні малюнки, різьблені орнаменти на виробах, прикраси?",
                    Picture = Path.Combine(AppContext.BaseDirectory, "Data", "Pictures", "historyAncient3.jpg"),
                    Options = new List<string> {
                        "палеоліт",
                        "мезоліт",
                        "неоліт",
                        "бронзовий вік"
                    },
                    CorrectOption = new List<int> { 2 },
                    DifficultyRating = 1,
                    Test = historyTestSubtopic2
                },
                new Question
                {
                    Text = "Що було однією з особливостей розвитку грецьких міст-держав Північного Причорномор’я в VII–VI ст. до н. е.?",
                    Options = new List<string> {
                        "державно-політична незалежність колоній від метрополій",
                        "федеративне об’єднання всіх міст-держав навколо Ольвії",
                        "карбування єдиної монети для новозаснованих колоній",
                        "військова залежність міст-держав від місцевих племен"
                    },
                    CorrectOption = new List<int> { 2 },
                    DifficultyRating = 1,
                    Test = historyTestSubtopic2
                },
                new Question
                {
                    Text = "Що з наведеного стосується історії скіфських племен?",
                    Picture = Path.Combine(AppContext.BaseDirectory, "Data", "Pictures", "historyAncient.jpg"),
                    Options = new List<string> {
                        "налагодження торговельних зв’язків із грецькими містами-колоніями",
                        "утвердження монотеїстичної релігії",
                        "здійснення грабіжницьких походів проти Римської імперії",
                        "витіснення на Кримський півострів сарматськими племенами",
                        "створення загонів важкоозброєної піхоти",
                        "винайдення колісного транспорту",
                        "панування в образотворчому мистецтві «звіриного стилю»"
                    },
                    CorrectOption = new List<int> { 0, 3, 6 },
                    DifficultyRating = 1,
                    Test = historyTestSubtopic2
                },
                new Question
                {
                    Text = "Що з наведеного стосується історії сарматських племен?",
                    Picture = Path.Combine(AppContext.BaseDirectory, "Data", "Pictures", "historyAncient.jpg"),
                    Options = new List<string> {
                        "грабіжницькі напади на придунайські провінції Римської імперії",
                        "створення рабовласницької держави",
                        "ведення осілого способу життя",
                        "формування загонів важкоозброєної кінноти",
                        "витіснення кіммерійців на Кримський півострів",
                        "поширення християнства серед панівної верстви суспільства",
                        "збереження пережитків матріархату"
                    },
                    CorrectOption = new List<int> { 0, 3, 6 },
                    DifficultyRating = 1,
                    Test = historyTestSubtopic2
                },
                new Question
                {
                    Text = "Велике розселення слов’ян тривало протягом",
                    Options = new List<string> {
                        "І ст. до н. е. — І ст. н. е.",
                        "І–ІІ ст.",
                        "ІІІ–IV ст.",
                        "V–VII ст."
                    },
                    CorrectOption = new List<int> { 3 },
                    DifficultyRating = 1,
                    Test = historyTestSubtopic2
                },
                new Question
                {
                    Text = "Укажіть характерні риси розвитку Трипільської культури.",
                    Options = new List<string> {
                        "орнаментація керамічного посуду",
                        "здійснення грабіжницьких набігів",
                        "ведення кочового скотарства",
                        "осілий спосіб життя",
                        "виготовлення бронзових знарядь праці",
                        "будівництво укріплених міст",
                        "ведення орного землеробства"
                    },
                    CorrectOption = new List<int> { 0, 3, 6 },
                    DifficultyRating = 1,
                    Test = historyTestSubtopic2
                },
                new Question
                {
                    Text = "На якому етапі розвитку первісного суспільства на українських землях уперше з’являються наскельні малюнки, різьблені орнаменти на виробах, прикраси?",
                    Picture = Path.Combine(AppContext.BaseDirectory, "Data", "Pictures", "historyAncient4.jpg"),
                    Options = new List<string> {
                        "\"Скіфо-сарматська доба\"",
                        "\"Дивосвіт Трипілля\"",
                        "\"Язичництво давніх слов’ ян\"",
                        "\"Ювелірні шедеври Київської Русі\""
                    },
                    CorrectOption = new List<int> { 0 },
                    DifficultyRating = 1,
                    Test = historyTestSubtopic2
                },
                new Question
                {
                    Text = "Що характерне для розвитку архітектури етапу римської колонізації?",
                    Options = new List<string> {
                        "Впровадження античної техніки будівництва",
                        "Збудовані великі оборонні укріплення",
                        "Сприятливий клімат для садівництва",
                        "Умови для виявлення стародавніх ремесел"
                    },
                    CorrectOption = new List<int> { 0 },
                    DifficultyRating = 1,
                    Test = historyTestSubtopic2
                }
            };

            foreach (var question in questions)
            {
                var existingQuestion = _context.Questions.FirstOrDefault(q => q.Text == question.Text && q.TestId == question.Test.Id);
                if (existingQuestion == null)
                {
                    var newQuestion = new Question
                    {
                        Text = question.Text,
                        Options = question.Options,
                        CorrectOption = question.CorrectOption,
                        DifficultyRating = question.DifficultyRating,
                        Test = question.Test
                    };

                    if (!string.IsNullOrEmpty(question.Picture))
                    {
                        newQuestion.Picture = question.Picture;
                    }

                    _context.Questions.Add(newQuestion);
                    _context.SaveChanges();
                }
            }

            _context.SaveChanges();
        }
    }
}
