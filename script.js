// script.js - Кнопка для отображения/скрытия картинки

// Ждём полной загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
    
    // Создаём контейнер для кнопки и картинки
    const buttonContainer = document.createElement('div');
    buttonContainer.style.textAlign = 'center';
    buttonContainer.style.margin = '40px 0';
    buttonContainer.style.padding = '20px';
    
    // Создаём кнопку
    const toggleButton = document.createElement('button');
    toggleButton.textContent = 'Показать картинку';
    
    // Стилизация кнопки
    toggleButton.style.backgroundColor = '#4CAF50'; // Приятный зелёный цвет
    toggleButton.style.border = 'none';
    toggleButton.style.color = 'white';
    toggleButton.style.padding = '15px 32px';
    toggleButton.style.textAlign = 'center';
    toggleButton.style.textDecoration = 'none';
    toggleButton.style.display = 'inline-block';
    toggleButton.style.fontSize = '16px';
    toggleButton.style.fontWeight = 'bold';
    toggleButton.style.margin = '10px 2px';
    toggleButton.style.cursor = 'pointer';
    toggleButton.style.borderRadius = '50px';
    toggleButton.style.transition = 'all 0.3s ease';
    toggleButton.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
    
    // Эффект при наведении на кнопку
    toggleButton.addEventListener('mouseenter', function() {
        this.style.backgroundColor = '#45a049';
        this.style.transform = 'scale(1.05)';
        this.style.boxShadow = '0 6px 12px rgba(0,0,0,0.3)';
    });
    
    toggleButton.addEventListener('mouseleave', function() {
        this.style.backgroundColor = '#4CAF50';
        this.style.transform = 'scale(1)';
        this.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
    });
    
    // Создаём контейнер для картинки
    const imageContainer = document.createElement('div');
    imageContainer.style.textAlign = 'center';
    imageContainer.style.margin = '20px 0';
    imageContainer.style.display = 'none'; // Изначально скрыта
    
    // Создаём картинку
    const toggleImage = document.createElement('img');
    toggleImage.src = 'https://img-cdn.hltv.org/gallerypicture/3oO0l7SL9W0xm2rHuXf0bk.jpg?bg=3e4c54&h=200&ixlib=java-2.1.0&rect=289%2C125%2C963%2C963&w=200&s=9d1e5c63dc0698823788752c99d62f58';
    toggleImage.alt = 'Дополнительное изображение';
    
    // Задаём размеры картинки
    toggleImage.style.width = '300px';
    toggleImage.style.height = '300px';
    toggleImage.style.objectFit = 'cover';
    toggleImage.style.borderRadius = '20px';
    toggleImage.style.boxShadow = '0 10px 20px rgba(0,0,0,0.2)';
    toggleImage.style.border = '3px solid white';
    toggleImage.style.transition = 'transform 0.3s ease';
    
    // Эффект при наведении на картинку
    toggleImage.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
    });
    
    toggleImage.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
    
    // Добавляем картинку в контейнер
    imageContainer.appendChild(toggleImage);
    
    // Добавляем кнопку и контейнер на страницу
    buttonContainer.appendChild(toggleButton);
    
    // Находим место для вставки (после основного контента)
    const container = document.querySelector('.container:last-of-type');
    if (container && container.parentNode) {
        container.parentNode.insertBefore(buttonContainer, container.nextSibling);
        container.parentNode.insertBefore(imageContainer, buttonContainer.nextSibling);
    } else {
        // Запасной вариант - добавить в body
        document.body.appendChild(buttonContainer);
        document.body.appendChild(imageContainer);
    }
    
    // Добавляем функционал кнопки (показать/скрыть)
    let isImageVisible = false;
    
    toggleButton.addEventListener('click', function() {
        if (isImageVisible) {
            // Скрываем картинку
            imageContainer.style.display = 'none';
            toggleButton.textContent = 'Показать картинку';
            toggleButton.style.backgroundColor = '#4CAF50';
            isImageVisible = false;
        } else {
            // Показываем картинку
            imageContainer.style.display = 'block';
            toggleButton.textContent = 'Скрыть картинку';
            toggleButton.style.backgroundColor = '#ff5722'; // Меняем цвет при показе
            isImageVisible = true;
        }
    });
    
});