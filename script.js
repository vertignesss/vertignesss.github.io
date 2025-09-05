
document.addEventListener('DOMContentLoaded', function() {
    // Элементы переключения ролей
    const roleButtons = document.querySelectorAll('.role-btn');
    const roleContents = document.querySelectorAll('.role-content');
    
    // Функция переключения ролей
    function switchRole(role) {
        // Обновляем кнопки
        roleButtons.forEach(btn => {
            if (btn.dataset.role === role) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        
        // Показываем/скрываем контент
        roleContents.forEach(content => {
            if (content.id === `${role}-content`) {
                content.classList.add('active');
            } else {
                content.classList.remove('active');
            }
        });
        
        // Сохраняем выбор в localStorage
        localStorage.setItem('selectedRole', role);
    }
    
    // Обработчики кликов на кнопки
    roleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const role = this.dataset.role;
            switchRole(role);
        });
    });
    
    // Восстанавливаем выбор при загрузке страницы
    const savedRole = localStorage.getItem('selectedRole');
    if (savedRole) {
        switchRole(savedRole);
    }
    
    // Функционал для создания сессии (мастер)
    const createSessionBtn = document.querySelector('.btn-create');
    const sessionForm = document.querySelector('.session-form');
    const cancelBtn = document.querySelector('.btn-cancel');
    
    if (createSessionBtn && sessionForm && cancelBtn) {
        createSessionBtn.addEventListener('click', function() {
            sessionForm.style.display = 'block';
            this.style.display = 'none';
        });
        
        cancelBtn.addEventListener('click', function() {
            sessionForm.style.display = 'none';
            createSessionBtn.style.display = 'block';
        });
    }
    
    // Функционал для присоединения к сессии (игрок)
    const joinButtons = document.querySelectorAll('.btn-join:not(:disabled)');
    
    joinButtons.forEach(button => {
        button.addEventListener('click', function() {
            const sessionCard = this.closest('.session-card');
            const sessionName = sessionCard.querySelector('h3').textContent;
            
            // Показываем подтверждение
            if (confirm(`Вы хотите присоединиться к сессии "${sessionName}"?`)) {
                this.textContent = 'Ожидание подтверждения...';
                this.disabled = true;
                this.style.background = 'gold';
                this.style.color = 'darkorchid';
                
                // Здесь можно добавить AJAX запрос к серверу
                setTimeout(() => {
                    alert(`Заявка на сессию "${sessionName}" отправлена мастеру!`);
                }, 1000);
            }
        });
    });
    
    // Функционал редактирования и удаления сессий (мастер)
    const editButtons = document.querySelectorAll('.btn-edit');
    const deleteButtons = document.querySelectorAll('.btn-delete');
    
    editButtons.forEach(button => {
        button.addEventListener('click', function() {
            const session = this.closest('.master-session');
            const sessionName = session.querySelector('h3').textContent;
            alert(`Редактирование сессии: ${sessionName}`);
            // Здесь можно открыть форму редактирования
        });
    });
    
    deleteButtons.forEach(button => {
        button.addEventListener('click', function() {
            const session = this.closest('.master-session');
            const sessionName = session.querySelector('h3').textContent;
            
            if (confirm(`Вы уверены, что хотите удалить сессию "${sessionName}"?`)) {
                session.style.opacity = '0';
                session.style.transition = 'opacity 0.3s ease';
                
                setTimeout(() => {
                    session.remove();
                    alert(`Сессия "${sessionName}" удалена!`);
                }, 300);
            }
        });
    });
    
    // Обработка формы создания сессии
    const sessionCreationForm = document.querySelector('.session-form form');
    
    if (sessionCreationForm) {
        sessionCreationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const sessionName = this.querySelector('input[type="text"]').value;
            const sessionSystem = this.querySelector('select').value;
            const sessionDateTime = this.querySelector('input[type="datetime-local"]').value;
            const maxPlayers = this.querySelector('input[type="number"]').value;
            
            // Валидация
            if (!sessionName || !sessionSystem || !sessionDateTime) {
                alert('Пожалуйста, заполните все обязательные поля!');
                return;
            }
            
            // Создаем новую сессию
            createNewSession(sessionName, sessionSystem, sessionDateTime, maxPlayers);
            
            // Сбрасываем форму
            this.reset();
            sessionForm.style.display = 'none';
            createSessionBtn.style.display = 'block';
            
            alert(`Сессия "${sessionName}" создана успешно!`);
        });
    }
    
    // Функция создания новой сессии
    function createNewSession(name, system, datetime, maxPlayers) {
        const masterSessions = document.querySelector('.master-sessions');
        
        const newSession = document.createElement('div');
        newSession.className = 'master-session';
        newSession.innerHTML = `
            <div class="session-controls">
                <h3>${name}</h3>
                <div class="session-actions">
                    <button class="btn-edit">✏️</button>
                    <button class="btn-delete">🗑️</button>
                </div>
            </div>
            <div class="session-details">
                <p><strong>Система:</strong> ${system} • <strong>Дата:</strong> ${formatDateTime(datetime)}</p>
                <p><strong>Участники:</strong> 0/${maxPlayers} подтверждено</p>
            </div>
            <div class="participants-list">
                <h4>Участники:</h4>
                <p style="color: #666; font-style: italic;">Пока нет участников</p>
            </div>
        `;
        
        masterSessions.appendChild(newSession);
        
        // Добавляем обработчики для новых кнопок
        newSession.querySelector('.btn-edit').addEventListener('click', function() {
            const sessionName = this.closest('.master-session').querySelector('h3').textContent;
            alert(`Редактирование сессии: ${sessionName}`);
        });
        
        newSession.querySelector('.btn-delete').addEventListener('click', function() {
            const session = this.closest('.master-session');
            const sessionName = session.querySelector('h3').textContent;
            
            if (confirm(`Вы уверены, что хотите удалить сессию "${sessionName}"?`)) {
                session.style.opacity = '0';
                session.style.transition = 'opacity 0.3s ease';
                
                setTimeout(() => {
                    session.remove();
                    alert(`Сессия "${sessionName}" удалена!`);
                }, 300);
            }
        });
    }
    
    // Функция форматирования даты и времени
    function formatDateTime(datetimeString) {
        const date = new Date(datetimeString);
        return date.toLocaleString('ru-RU', {
            day: 'numeric',
            month: 'long',
            hour: '2-digit',
            minute: '2-digit'
        });
    }
});