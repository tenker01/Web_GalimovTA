<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <title>Главная страница</title>
    <style>
        * {
            margin: 0px 0px 0px 0px;
            padding: 0px 0px 0px 0px;
        }

        body, html {
            padding: 3px 3px 3px 3px;
            background-color: #D8DBE2;
            font-family: Verdana, sans-serif;
            font-size: 11pt;
            text-align: center;
        }

        div.main_page {
            position: relative;
            display: table;
            width: 800px;
            margin-bottom: 3px;
            margin-left: auto;
            margin-right: auto;
            padding: 0px 0px 0px 0px;
            border-width: 2px;
            border-color: #212738;
            border-style: solid;
            background-color: #FFFFFF;
            text-align: center;
        }

        div.page_header {
            height: 99px;
            width: 100%;
            background-color: #F5F6F7;
        }

        div.page_header span {
            margin: 15px 0px 0px 50px;
            font-size: 180%;
            font-weight: bold;
        }

        div.page_header img {
            margin: 3px 0px 0px 40px;
            border: 0px 0px 0px;
        }

        div.content_section {
            margin: 3px 3px 3px 3px;
            background-color: #FFFFFF;
            text-align: center;
            padding: 40px 20px;
        }

        .auth-links {
            font-size: 18px;
            margin: 20px 0;
        }

        .auth-links a {
            text-decoration: none;
            font-weight: bold;
            color: #4CAF50;
            font-size: 20px;
            margin: 0 10px;
        }

        .auth-links a:hover {
            text-decoration: underline;
            color: #2E7D32;
        }

        a {
            text-decoration: none;
            font-weight: bold;
        }

        a:hover {
            background-color: #000000;
            color: #FFFFFF;
        }
    </style>
</head>
<body>
    <div class="main_page">
        <div class="page_header floating_element">
            <img src="/icons/openlogo-75.png" alt="Logo" class="floating_element"/>
            <span class="floating_element">
                Добро пожаловать
            </span>
        </div>

        <div class="content_section floating_element">
            <div class="content_section_text">
                <?php
                // Проверяем наличие куки 'User'
                if (!isset($_COOKIE['User'])) {
                    ?>
                    <div class="auth-links">
                        <a href="/registration.php">Зарегистрируйтесь</a> или 
                        <a href="/login.php">войдите</a>, чтобы просматривать контент!
                    </div>
                    <?php
                } else {
                    // Пользователь авторизован - здесь будет основной контент
                    // Пока оставляем пустым, как требует задание
                }
                ?>
            </div>
        </div>
    </div>
</body>
</html>
