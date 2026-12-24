# NIGHTSHIFT • происхождение материалов

## Салон BMW

Салон и кузов взяты из модели [BMW M4 Competition M Package](https://sketchfab.com/3d-models/bmw-m4-competition-m-package-5c0a2dafb1ad408d9fc9eeef9aee531b) автора [𝙎𝙍𝙏 𝙋𝙚𝙧𝙛𝙤𝙢𝙖𝙣𝙘𝙚™](https://sketchfab.com/TheRealSRT). Условия [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). Автор, ссылка и лицензия извлечены из поля asset.extras исходного GLB. Для подготовки использовалась [доступная копия файла в bmwGLB](https://github.com/coopercodes/bmwGLB/blob/main/bmw_m4_competition_m_package.glb).

Из исходной модели взята геометрия салона. Для анимации приветствия на iDrive кузов отрисован в Blender с собственными материалами, освещением и камерой. Передняя и задняя оси разделены. Колёса вращаются по пройденному пути, положение кузова при торможении рассчитано игровой моделью подвески. В версии для салона скрыты кузов и ненужные узлы, изменены разделение деталей, нормали, UV, материалы, отделка и масштаб. В отдельные узлы выделены кресло водителя, рулевая колонка и подрулевые переключатели. Добавлены контактное затенение вершин и сжатие Meshopt. Руль, кнопки, облицовка консоли, селектор, блок климатической установки, рабочие дисплеи, зеркала, руки и программные механизмы построены для этого прототипа.

Для камеры сзади из той же модели подготовлен отдельный кузов в `cockpit/exterior/`. Пересобраны материалы и нормали, добавлены контактные тени, вращение колёс, работа фонарей и обе номерные таблички. Геометрия упакована в Meshopt, текстуры в KTX2.

## Mercedes-AMG E 63 S

Геометрия седана W213 и салона построена для NIGHTSHIFT по фотографиям и размерным чертежам. Отдельные элементы тормозных дисков, основание эмблемы и задние знаки адаптированы из [2018 Mercedes Benz E63 AMG S Wagon](https://sketchfab.com/3d-models/2018-mercedes-benz-e63-amg-s-wagon-da7dc289aeee4c8590762a1218b1bc6d), автор SINNIK, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Масштаб, геометрия, фаски, контуры, материалы и крепления переработаны. Копия получена из [Objaverse](https://huggingface.co/datasets/allenai/objaverse), база данных под [ODC-By 1.0](https://opendatacommons.org/licenses/by/1-0/). HDRI [Autumn Crossing](https://polyhaven.com/a/autumn_crossing) от Poly Haven под [CC0](https://polyhaven.com/license) используется в студии. Марки и эмблемы принадлежат правообладателям. Проект не связан с производителями автомобилей.

Для M177 адаптированы два фрагмента Auto-chippen.nl (chiptuning) / DTMobility, [роликовый стенд](https://www.youtube.com/watch?v=0-N1izZ92F4) и [выхлоп](https://www.youtube.com/watch?v=-S8XB5t5I8U), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). До первой вспышки в цилиндрах слышен [механизм стартера более раннего E 63](https://www.youtube.com/watch?v=J8eSfSaZRUc) из записи Erwin Lindsen под той же лицензией. [Названия, обработка и файлы](audio/CREDITS.txt).

## BMW M5 E60 и Mercedes-Benz CLS 63 AMG C219

Геометрия кузовов и салонов построена для NIGHTSHIFT по фотографиям и габаритам автомобилей 2009–2010 годов. Аналоговые приборы и меню в стилистике iDrive CIC и COMAND NTG 2.5 нарисованы для игры. Въезд каждой машины отрисован по её трёхмерной модели. Для новых моторов S85 и M156 использован собственный синтез. [Сведения о звуке](audio/CREDITS.txt).

## Центральный дисплей

Для интерфейса использованы материалы предоставленного комплекта NIGHTSHIFT Menu Source. Фоны и пиктограммы подготовлены для текстуры дисплея. Для Mercedes адаптированы оформление MBUX, векторные пиктограммы и знаки из того же комплекта. Гараж и эмблемы для загрузки адаптированы из комплекта. Для анимаций приветствия и каталога использованы игровые модели BMW M4 и Mercedes-AMG E 63 S. Схема контурной подсветки отрисована по игровой модели салона W213. [Знак BMW и логотип M](https://www.bmw-m.com/etc.clientlibs/settings/wcm/designs/bmwcom/base/resources/ci2020/img/logo-bmw-m.svg) принадлежат правообладателям.

Open Sans, Light, Regular и Semibold. Digitized data copyright (c) 2010–2011, Google Corporation. [Apache License 2.0](licenses/OpenSans.txt).

## Дорога и окружение

Исходные карты и панорамы [Poly Haven, CC0](https://polyhaven.com/license) преобразованы для реального времени. Для окружения используются [Night Bridge](https://polyhaven.com/a/night_bridge) и верхняя часть [Shanghai Bund](https://polyhaven.com/a/shanghai_bund). Для салона использована [Brown Leather](https://polyhaven.com/a/brown_leather), для дороги и сооружений — [Clean Asphalt](https://polyhaven.com/a/clean_asphalt), [Asphalt 04](https://polyhaven.com/a/asphalt_04) и [Concrete Wall 003](https://polyhaven.com/a/concrete_wall_003). Модели сооружений, материалы, знаки и разметка созданы для NIGHTSHIFT. Деревья созданы в Blender и отрендерены в атлас.

Картографическая основа маршрута, навигации, береговой линии, кварталов и растительности © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Производная база предоставляется под [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). [Описание слоёв и доступ к данным](map/README.md). Профиль высот, детали застройки, позиции щитов и фонарей приближённые.

## Другие машины и звук

- [Список 12 машин, авторов и изменений](traffic/CREDITS.md). Геометрия и текстуры по CC BY 4.0. Данные из Objaverse по ODC-By 1.0.
- [Записи двигателя, окружения, органов управления и музыка](audio/CREDITS.txt). Двигатель S58 записан FiExhaust на M3 G80, фрагменты под CC BY 3.0. Дополнительные полевые записи по CC0.

## Компоненты, поставляемые с игрой

[Three.js](licenses/three.txt), [Meshoptimizer](licenses/meshoptimizer-license.txt), [KTX-Parse](licenses/KTX-Parse-license.txt), [zstddec](licenses/zstddec-license.txt), [Zstandard](licenses/zstd-license.txt), [Basis Universal](basis/LICENSE.txt).

При передаче сборки сохраняйте этот файл и указанные атрибуции. Названия, эмблемы и марки принадлежат соответствующим правообладателям. Проект не является продуктом или официальным симулятором BMW, дорожного оператора или других упомянутых компаний.
