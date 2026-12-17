# Профиль студента

Практическая работа № 2. Копейкин, группа 3.2ИСИП-4.

[Отчёт Word](Копейкин%20—%20Практическая%202.docx) · [Макет SVG](design/Копейкин_Экран_Профиля.svg)

<img src="design/profile.png" alt="Предпросмотр карточки студента" width="270">

## Запуск

Откройте корневую папку проекта в Android Studio. Для сборки нужны JDK 17 и Android SDK 35. Выберите устройство с Android 11 (API 30) или новее и нажмите Run.

Кнопка «Показать контакты» и значок конверта выводят учебные почту и телефон в Toast. Значок профиля показывает фамилию и группу. Контакты вымышленные.

## Файлы

- [Разметка](app/src/main/res/layout/activity_main.xml) содержит вертикальный LinearLayout и нижнюю панель.
- [MainActivity.kt](app/src/main/java/ru/kopeykin/profile/MainActivity.kt) открывает экран и обрабатывает нажатия.
- [strings.xml](app/src/main/res/values/strings.xml) хранит подписи, сведения о студенте и название приложения.
- [AndroidManifest.xml](app/src/main/AndroidManifest.xml) задаёт стартовую Activity.
- [build.gradle.kts](app/build.gradle.kts) определяет пакет и версии SDK.

## Макет

Файл SVG можно перетащить в Figma. Для создания редактируемой карточки с Auto Layout предусмотрен локальный плагин в папке design/figma. В настольной Figma выберите Plugins → Development → Import plugin from manifest и откройте manifest.json из этой папки. Запустите плагин в пустом файле дизайна. Он создаст фрейм 360 × 800 с вертикальным интервалом 16 px между полями.

## Проверка

Сборка APK и проверка подписи прошли успешно. Предпросмотр получен через Layoutlib из Android Studio с помощью Paparazzi. Запуск на эмуляторе и проверка Toast на устройстве не проводились.
