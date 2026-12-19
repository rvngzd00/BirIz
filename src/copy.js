// AZ source and EN/RU drafts. One row per translation key.
import { locales } from "./routes";
const rows = `
hinged-bm-83|BM-83 üçün çərçivə dərinliyi variantdan asılıdır. Sorğuda açılma üsulunu qeyd edin.|The catalogue lists alternative frame depths for BM-83. Include the opening method in your enquiry.|Для BM-83 указано несколько вариантов глубины рамы. Уточните способ открывания в запросе.
hinged-bm-72|BM-72 üçün bir neçə açılma üsulu göstərilib. Seçdiyiniz üsulun çərçivəyə uyğunluğunu dəqiqləşdirin.|Several opening methods are listed for BM-72. Check which are available for the selected frame.|Для BM-72 указано несколько способов открывания. Уточните, какие из них подходят для выбранной рамы.
hinged-bm-66|BM-66 menteşəli sistemdir. Sorğuda pəncərənin və ya qapının açılma istiqamətini qeyd edin.|BM-66 is a hinged system. Specify which way the window or door should open.|BM-66 — распашная система. Укажите, в какую сторону должно открываться окно или дверь.
hinged-bm-55|BM-55 sistemində çərçivənin və qanadın dərinlikləri fərqlidir. Ölçüləri ayrıca nəzərə alın.|The BM-55 frame and sash have different depths. Check both dimensions when planning the opening.|У BM-55 глубина рамы и створки различается. Учитывайте оба размера при планировании проёма.
hinged-es45-ey45|ES-45 və EY-45 eyni kataloq səhifəsindədir. Sorğuda variantı qeyd edin.|ES-45 and EY-45 share a catalogue entry. Specify the variant in your enquiry.|ES-45 и EY-45 объединены в каталоге. Укажите нужный вариант в запросе.
hinged-v60|Kataloqda V-60 üçün çərçivə və qanad dərinlikləri eyni göstərilib.|The V-60 catalogue entry lists the same depth for the frame and sash.|В каталоге для V-60 указана одинаковая глубина рамы и створки.
hinged-smartness-37|Smartness 37 üçün çərçivə dərinliyinin ümumi quraşdırma ölçüsünə uyğunluğunu dəqiqləşdirin.|For Smartness 37, confirm whether the listed frame depth includes the entire assembly.|Для Smartness 37 уточните, включает ли глубина рамы весь узел.
hinged-bm-60|BM-60 sisteminin çərçivəsi və qanadı üçün ayrı ölçülər göstərilib. Şüşənin uyğunluğunu seçilmiş profil üzrə yoxlayın.|BM-60 lists separate frame and sash dimensions. Check glazing compatibility for your chosen profile.|Для BM-60 указаны отдельные размеры рамы и створки. Уточните совместимость остекления с выбранным профилем.
curtain-bg90|BG-90 panel fasad sistemidir. Görünən en fasadın xaricdən görünən profil hissəsinə aiddir.|BG-90 is a panel façade system. Visible width refers to the face of the profile seen from outside.|BG-90 — панельная фасадная система. Видимая ширина относится к лицевой части профиля.
curtain-bg60|BG-60 asma fasad sistemidir. Termik baryerin materialını seçilmiş variant üzrə dəqiqləşdirin.|BG-60 is a curtain wall system. Confirm the thermal break material for your variant.|BG-60 — система навесного фасада. Уточните материал терморазрыва для выбранного варианта.
curtain-bg50|BG-50 və BG50-STEEL kataloqda ayrı göstərilib. Sorğuda tam kodu qeyd edin.|BG-50 and BG50-STEEL are listed separately. Use the full product code in your enquiry.|BG-50 и BG50-STEEL указаны отдельно. Приведите полный код в запросе.
curtain-ag50|AG-50 üçün müxtəlif fasad variantları göstərilib. Sorğuda profilin görünüşünü təsvir edin.|AG-50 appears in several façade configurations. Describe the desired exterior profile appearance in your enquiry.|Для AG-50 указаны разные варианты фасада. Опишите желаемый вид профиля снаружи.
curtain-bg50-steel|Sorğuda BG50-STEEL kodunu tam yazın. Bu sistemin ölçüləri ayrıca dəqiqləşdirilir.|Use the full BG50-STEEL code in your enquiry. Its dimensions require separate confirmation.|Укажите полный код BG50-STEEL. Размеры этой системы требуют отдельного подтверждения.
curtain-sunshade|Fasadın kölgələnməsi üçün lamellərin bucağını sorğuda qeyd edin.|For façade shading, indicate whether the blades should be fixed or adjustable.|Для затенения фасада укажите, нужны ли ламели с фиксированным или регулируемым углом.
sliding-bk77|BK-77 sürmə sistemləri qrupundadır. Sorğuda açılışın ölçülərini qeyd edin.|BK-77 belongs to the sliding family. Include the opening dimensions in your enquiry.|BK-77 входит в группу раздвижных систем. Укажите размеры проёма в запросе.
sliding-bs66|BS-66 üçün çərçivə dərinliyi iki relsli varianta aiddir.|The listed BS-66 frame depth applies to the double-track variant.|Глубина рамы BS-66 указана для двухрельсового варианта.
sliding-s4000|S-4000 qaldırılıb sürüşdürülən sistem kimi göstərilib. Çərçivə dərinliyini seçilmiş sxem üzrə dəqiqləşdirin.|S-4000 is listed as a lift-and-slide system. Confirm the frame depth for your layout.|S-4000 указан как подъёмно-раздвижная система. Уточните глубину рамы для выбранной схемы.
sliding-maestro120|Maestro 120 üçün relslərin sayını və şüşənin qalınlığını ayrıca dəqiqləşdirin.|For Maestro 120, confirm the track arrangement and glazing thickness separately.|Для Maestro 120 отдельно уточните схему направляющих и толщину остекления.
sliding-maestro89|Maestro 89 üçün bir neçə çərçivə dərinliyi göstərilib. Sorğuda rels sxemini qeyd edin.|Maestro 89 lists alternative frame depths. Specify the track layout in your enquiry.|Для Maestro 89 указано несколько вариантов глубины рамы. Уточните схему направляющих в запросе.
sliding-maestro60|Maestro 60 kataloqda qatlanan sistem kimi təsvir edilir. Sorğuda panellərin sayını qeyd edin.|Maestro 60 is described as a folding system. Include the desired number of panels.|В каталоге Maestro 60 описана как складная система. Укажите нужное число панелей.
office-bob|BOB ofis arakəsməsi üçün tək və ya ikiqat şüşələnmə variantını dəqiqləşdirin.|For BOB office partitions, specify whether you are considering single or double glazing.|Для офисных перегородок BOB укажите предпочтительный вариант остекления — одинарное или двойное.
office-bpk|BPK üçün şüşə və ya alternativ panel seçimini sorğuda qeyd edin.|For BPK, indicate whether you are considering glass or a different infill panel.|Для BPK уточните, планируете ли вы использовать стекло или другую панель.
office-bzb|BZB daxili qapı və arakəsmələr qrupuna aiddir. Şüşə qalınlığını seçilmiş variant üzrə dəqiqləşdirin.|BZB is listed for interior doors and partitions. Confirm the glazing thickness for your variant.|BZB указана для внутренних дверей и перегородок. Уточните толщину остекления для выбранного варианта.
topic2|Memarlıq həlləri|Architectural solutions|Архитектурные решения
topic1|Fasad texnologiyaları|Façade technology|Фасадные технологии
topic3|Daxili məkanlar|Interiors|Интерьеры
topic0|Profilin quruluşu|Profile design|Конструкция профиля
headline1|Şüşə fasad~sistemləri|Glazed façade~systems|Стеклянные~фасады
headline3|Ofis üçün şüşə~arakəsmələr|Glass partitions~for offices|Офисные~перегородки
headline0|Menteşəli pəncərə~və qapılar|Hinged windows~and doors|Распашные окна~и двери
lead1|Panel və asma fasad sistemlərini profilin görünən eninə görə müqayisə edin.|Compare panel and curtain wall systems by visible profile width.|Сравните модульные и навесные фасады по видимой ширине профиля.
lead3|İşığı qoruyaraq iş və görüş sahələrini şüşə ilə ayırın.|Separate workspaces and meeting rooms while keeping natural light in view.|Разделяйте рабочие зоны и переговорные, сохраняя естественный свет.
lead0|BM seriyasında çərçivə, qanad və şüşənin birləşməsini yaxından araşdırın.|Inspect how the frame, sash and glass meet in the BM series.|Изучите соединение рамы, створки и стекла в серии BM.
tab2|Sürmə sistemlər|Sliding systems|Раздвижные системы
tab1|Şüşə fasadlar|Glazed façades|Фасады
tab3|Ofis arakəsmələri|Office partitions|Перегородки
tab0|Pəncərə və qapılar|Windows & doors|Окна и двери
play|Slaydları başlat|Play slides|Запустить слайды
pause|Fasilə|Pause|Пауза
home|Ana səhifə|Home|Главная
products|Məhsullar|Products|Продукция
systems|Sistemlərimiz|Our systems|Наши системы
applications|Tətbiq sahələri|Applications|Применение
technical|Texniki resurslar|Technical resources|Технические материалы
about|Haqqımızda|About us|О нас
contact|Əlaqə|Contact|Контакты
privacy|Məxfilik siyasəti|Privacy policy|Политика конфиденциальности
terms|İstifadə şərtləri|Terms of use|Условия использования
insights|Məqalələr|Insights|Статьи
faq|Tez-tez verilən suallar|FAQ|Частые вопросы
qCompare|Sistemləri necə müqayisə edə bilərəm?|How can I compare systems?|Как сравнить системы?
aCompare|Kataloqda iki və ya üç məhsul seçin. Müqayisə düyməsi ilə ölçüləri yanaşı açın.|Select two or three products in the catalogue. Open Compare to view their dimensions side by side.|Выберите два или три изделия в каталоге и нажмите «Сравнить», чтобы увидеть размеры рядом.
qDrawing|3D model konkret məhsula aiddirmi?|Does the 3D model show a specific product?|Соответствует ли 3D-модель конкретному изделию?
qSend|Sorğunu necə göndərim?|How do I send an enquiry?|Как отправить запрос?
qData|Ölçüləri necə dəqiqləşdirim?|How do I confirm dimensions?|Как уточнить размеры?
aData|Məhsulun kodunu, açılışın enini və hündürlüyünü sorğuya əlavə edin. Kataloqdakı rəqəmləri layihə üçün ayrıca dəqiqləşdirin.|Include the product code, opening width and height in your enquiry. Confirm catalogue dimensions for your specific project.|Укажите код изделия, ширину и высоту проёма в запросе. Уточните размеры для вашего проекта.
pending|Bu bölmə üçün təsdiqlənmiş məzmun hələ yoxdur.|No approved content is available for this section yet.|Утверждённых материалов для этого раздела пока нет.
draft|İlkin versiya · Məzmun təsdiq gözləyir|Preview · Content pending approval|Предпросмотр · Материалы на согласовании
skip|Məzmuna keç|Skip to content|Перейти к содержанию
menu|Menyu|Menu|Меню
lang|Dil|Language|Язык
quote|Təklif al|Request a quote|Запросить цену
explore|Sistemləri kəşf et|Explore systems|Смотреть системы
all|Bütün məhsullar|All products|Вся продукция
hero|Alüminium və şüşə~sistemləri|Aluminium and glass~systems|Системы из стекла~и алюминия
intro|Müasir memarlıq üçün pəncərə, qapı, fasad və ofis arakəsmələri.|Explore aluminium solutions for windows, doors, façades and office partitions.|Откройте для себя решения для окон, дверей, фасадов и офисных перегородок.
partners|Tərəfdaşlarımız|Our partners|Партнёры
reviews|Müştəri rəyləri|Customer reviews|Отзывы клиентов
experience|9 illik təcrübə|Nine years of experience|Девять лет опыта
expertise|BİRİZ alüminium və şüşə fasadlar üzrə ixtisaslaşır. Fasadın ritmini profilin eni, daxili məkanın istifadəsini isə qapı və pəncərələrin açılma üsulu müəyyən edir.|BİRİZ specialises in aluminium and glass façades. Profile widths set the rhythm of a façade. The way doors and windows open shapes how the rooms inside can be used.|BİRİZ специализируется на фасадах из алюминия и стекла. Ширина профиля задаёт ритм фасада, а способ открывания окон и дверей влияет на планировку помещения.
directions|Marşrut|Get directions|Маршрут
story|BİRİZ kataloqunda menteşəli və sürmə sistemlər, asma fasadlar və ofis arakəsmələri yer alır.|The BİRİZ catalogue covers hinged and sliding systems, curtain walls and office partitions.|В каталоге BİRİZ представлены распашные и раздвижные системы, навесные фасады и офисные перегородки.
prev|Əvvəlki görüntü|Previous image|Предыдущее изображение
next|Növbəti görüntü|Next image|Следующее изображение
illustration|İllüstrasiya|Illustration|Иллюстрация
gallery|Memarlıq nümunələri|Architectural contexts|Архитектурные примеры
caption|Bu illüstrasiyalar sistemlərin tətbiqini göstərir. BİRİZ layihələrini əks etdirmir.|These illustrations show where systems can be used. They do not depict BİRİZ projects.|Иллюстрации показывают варианты применения систем. Это не проекты BİRİZ.
c0|Menteşəli sistemlər|Hinged systems|Распашные системы
c1|Asma fasad sistemləri|Curtain wall systems|Навесные фасады
c2|Sürmə sistemlər|Sliding systems|Раздвижные системы
c3|Ofis arakəsmələri|Office partitions|Офисные перегородки
c4|Dam işıqlığı|Roof skylights|Зенитные фонари
c5|Məhəccərlər|Railings|Ограждения
c6|Günəş qırıcı sistemləri|Sun shading|Солнцезащитные системы
z0|Menteşəli pəncərə və qapılar|Hinged windows and doors|Распашные окна и двери
z1|Şüşə fasad|Glazed façade|Остекление фасада
z2|Sürüşən qapılar|Sliding doors|Раздвижные двери
z3|Ofis daxilində bölgü|Office space division|Зонирование офиса
z4|Damdan təbii işıq|Daylight through the roof|Дневной свет через крышу
z5|Eyvanın kənarı|Balcony edge|Край балкона
z6|Fasadın kölgələnməsi|Façade shading|Затенение фасада
empty|Bu kateqoriyada hələ məhsul göstərilmir.|No products are listed in this category yet.|В этой категории пока нет продукции.
featured|Seçilmiş məhsullar|Selected products|Избранные продукты
related|Eyni kateqoriyada|In this category|В этой категории
finder|Sistem seçimi|System finder|Подбор системы
question|Binanın hansı hissəsi ilə maraqlanırsınız?|Which part of the building are you exploring?|Какая часть здания вас интересует?
guidance|Kataloq üzrə bələdçi. Texniki uyğunluğu mütəxəssislə dəqiqləşdirin.|Use this guide to explore the catalogue. Confirm technical suitability with a specialist.|Путеводитель по каталогу. Уточните техническую совместимость у специалиста.
building|Bina üzrə sistemlər|Explore the building|Системы в здании
show|Məhsullara bax|View products|Смотреть продукцию
search|Ad və ya kod ilə axtar|Search by name or code|Поиск по названию или коду
category|Kateqoriya|Category|Категория
results|Nəticələr|Results|Результаты
none|Məhsul tapılmadı|No products found|Ничего не найдено
reset|Sıfırla|Reset|Сбросить
compare|Müqayisə et|Compare|Сравнить
comparison|Məhsulların müqayisəsi|Product comparison|Сравнение продуктов
choose|İki və ya üç məhsul seçin.|Choose two or three products.|Выберите два или три продукта.
unverified|Ortaq təsdiqlənmiş texniki göstəricilər hələ yoxdur.|No shared technical specifications have been approved yet.|Общих подтверждённых характеристик пока нет.
spec|Texniki məlumat|Technical details|Технические данные
source|Kataloq məlumatı təsdiq gözləyir. Layihə üçün ölçüləri dəqiqləşdirin.|Catalogue data is pending review. Confirm dimensions before specifying.|Данные каталога проходят проверку. Уточните размеры для проекта.
noSpec|Texniki məlumatlar dəqiqləşdirilir.|Technical details are under review.|Характеристики уточняются.
noDocs|Təsdiqlənmiş sənəd hələ yoxdur.|No approved documents are available yet.|Утверждённых документов пока нет.
max_glass_thickness_mm|Maksimum şüşə qalınlığı|Maximum glass thickness|Максимальная толщина стекла
mullion_transom_depth_mm|Dikmə və tirin dərinliyi|Mullion and transom depth|Глубина стойки и ригеля
mullion_profile_range_mm|Dikmə profili|Mullion profile|Профиль стойки
profile_width_mm|Profilin eni|Profile width|Ширина профиля
blade_sizes_mm|Lamel ölçüləri|Blade sizes|Размеры ламелей
opening|Açılma üsulu|Opening type|Тип открывания
inOut|İçəri və ya çölə|Inward or outward|Внутрь или наружу
liftSlide|Qaldırılıb sürüşdürülən|Lift and slide|Подъёмно-сдвижной
folding|Qatlanan|Folding|Складной
noData|Məlumat yoxdur|Not listed|Нет данных
render|Kataloq təsviri|Catalogue illustration|Изображение из каталога
close|Bağla|Close|Закрыть
expand|Tam ekran|Full screen|Во весь экран
detail|Profil detalı|Profile detail|Деталь профиля
joint|Birləşmə|Joint|Соединение
frame_depth_mm|Çərçivə dərinliyi|Frame depth|Глубина рамы
double|Çərçivə dərinliyi (iki relsli)|Frame depth (double track)|Глубина рамы (два рельса)
sash_depth_mm|Qanad dərinliyi|Sash depth|Глубина створки
profile_wall_thickness_mm|Profilin divar qalınlığı|Profile wall thickness|Толщина стенки профиля
visible_profile_width_mm|Profilin görünən eni|Visible profile width|Видимая ширина профиля
frame_width_mm|Çərçivə eni|Frame width|Ширина рамы
thermal_break_mm|Termik baryer|Thermal break|Терморазрыв
seals|Kipləşdiricilər|Seals|Уплотнители
alloy|Ərinti|Alloy|Сплав
trim|Haşiyə|Trim|Наличник
trimValue|Teleskopik, tənzimlənən|Telescopic, adjustable|Телескопический, регулируемый
blades|Lamellər|Blades|Ламели
bladesValue|Sabit və ya tənzimlənən bucaq|Fixed or adjustable angle|Фиксированный или регулируемый угол
modelNote|Pəncərənin hissələrini şərti 3D modeldə araşdırın. Model miqyassızdır və konkret məhsulun texniki çertyoju deyil.|Explore how a window fits together in an illustrative 3D model. It is not to scale and does not represent a specific product.|Изучите устройство окна на условной 3D-модели. Это не чертёж конкретного изделия, масштаб не соблюдён.
launch|3D modeli aç|Explore in 3D|Открыть в 3D
loading|Yüklənir…|Loading…|Загрузка…
failed|3D görünüş əlçatan deyil. Kəsik sxemindən istifadə edin.|3D unavailable. Use the section diagram below.|3D недоступно. Используйте схему разреза.
sectionView|Kəsik|Section|Разрез
openView|Menteşəli|Hinged|Распашное
explode|Hissələrə ayır|Explode|Разобрать
assemble|Birləşdir|Assemble|Собрать
operate|Qanadı aç|Open sash|Открыть створку
shut|Qanadı bağla|Close sash|Закрыть створку
front|Öndən|Front|Спереди
angle|Bucaqdan|Perspective|В перспективе
spin|Döndər|Rotate|Вращать
drag|Döndərmək üçün sürüşdürün|Drag to rotate|Перетащите для вращения
anatomy|Pəncərənin quruluşu|Window anatomy|Устройство окна
schematic|Şərti kəsik · Miqyassız|Illustrative section · Not to scale|Условный разрез · Без масштаба
part0|Çərçivə|Frame|Рама
part1|Qanad|Sash|Створка
part2|Şüşə|Glazing|Остекление
part3|Kipləşdirici|Seal|Уплотнитель
part4|Termik baryer|Thermal break|Терморазрыв
desc0|Pəncərənin sabit xarici hissəsi.|The fixed perimeter of the window.|Неподвижная часть окна по периметру.
desc1|Şüşəni saxlayan hərəkətli hissə.|The moving section that holds the glass.|Подвижная часть, удерживающая стекло.
desc2|İşığı içəri buraxan şəffaf hissə.|The transparent surface that admits daylight.|Прозрачная часть, пропускающая дневной свет.
desc3|Birləşmə yerlərini sıxlaşdıran elastik hissə.|A flexible strip that closes gaps at joints.|Гибкая вставка для уплотнения стыков.
desc4|Profilin daxili və xarici metal hissələrini ayırır.|Separates the inside and outside metal sections.|Разделяет внутреннюю и наружную металлические части профиля.
zoom|Böyüt|Zoom in|Увеличить
out|Kiçilt|Zoom out|Уменьшить
context|Tətbiq illüstrasiyası · Məhsul çertyoju deyil|Application illustration · Not a product drawing|Пример применения · Не чертёж изделия
missing|Şəkil əlçatan deyil|Image unavailable|Изображение недоступно
project|Layihəniz üçün təklif|A quote for your project|Расчёт для вашего проекта
brief|Sorğu hazırla|Prepare enquiry|Подготовить запрос
notice|Sorğunu yoxladıqdan sonra e-poçt tətbiqinizdə göndərin və ya fayl kimi saxlayın. Sayt məlumatları avtomatik göndərmir.|Review your enquiry, then send it in your email app or save it as a file. This site does not send your details automatically.|Проверьте запрос и отправьте его из почтового приложения или сохраните в файл. Сайт не отправляет ваши данные автоматически.
residential|Yaşayış evi|Residential|Жилой дом
commercial|Kommersiya obyekti|Commercial|Коммерческий объект
office|Ofis|Office|Офис
facade|Fasad layihəsi|Façade project|Фасад
other|Digər|Other|Другое
width|En (mm)|Width (mm)|Ширина (мм)
height|Hündürlük (mm)|Height (mm)|Высота (мм)
invalid|Telefon nömrəsini və ya e-poçt ünvanını yoxlayın.|Enter a valid phone number or email address.|Проверьте телефон или адрес почты.
dimensionError|Ölçünü müsbət tam ədədlə daxil edin.|Enter dimensions in positive whole millimetres.|Введите размер в целых положительных миллиметрах.
previous|Geri|Back|Назад
continue|Davam et|Continue|Далее
review|Sorğunu yoxla|Review enquiry|Проверить запрос
compose|E-poçt tətbiqini aç|Open email app|Открыть почту
longMail|Sorğunu fayl kimi yükləyib e-poçta əlavə edin.|Download the full enquiry and attach it to your email.|Скачайте полный запрос и приложите его к письму.
saved|Yükləmə başladıldı. Faylı e-poçta əlavə edin.|Download started. Attach the file to your email.|Загрузка началась. Приложите файл к письму.
retry|Yükləmə alınmadı. Mətni köçürün və ya yenidən cəhd edin.|Download failed. Copy the summary or try again.|Ошибка загрузки. Скопируйте текст или повторите попытку.
inquiry|Layihəm üçün qiymət təklifi almaq istərdim.|I would like to request a quote for my project.|Хочу запросить расчёт для моего проекта.
required|Bu sahəni doldurun.|Please complete this field.|Заполните это поле.
panel|Panel fasad sistemi|Panel façade system|Панельная фасадная система
curtain|Asma fasad sistemi|Curtain wall system|Система навесного фасада
name|Ad|Name|Имя
method|Telefon və ya e-poçt|Phone or email|Телефон или почта
type|Layihənin növü|Project type|Тип проекта
product|Məhsul|Product|Продукт
message|Layihə haqqında|Project details|Описание проекта
save|Sorğunu yüklə|Download enquiry|Скачать запрос
optional|İstəyə bağlı|Optional|Необязательно
back|Yuxarı|Back to top|Наверх
lost|Səhifə tapılmadı|Page not found|Страница не найдена
`
  .trim()
  .split("\n")
  .map((l) => l.split("|"));
export const dictionary = (lang) =>
  Object.fromEntries(
    rows.map((row) => [row[0], row[1 + locales.indexOf(lang)]]),
  );
