document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const messageText = document.getElementById('message-text');
    const displayedPhoto = document.getElementById('displayed-photo');
    const heartsContainer = document.getElementById('hearts-container');
    
    // Photo arrays
    const yesPhotos = [
        'img/si/1.jpg',
        'img/si/2.jpg',
        'img/si/3.jpg',
        'img/si/4.jpg',
        'img/si/5.jpg',
        'img/si/6.jpg',
        'img/si/7.jpg',
        'img/si/8.jpg',
        'img/si/9.jpg',
        'img/si/10.jpg'
    ];
    
    const noPhotos = [
        'img/no/1.jpg',
        'img/no/2.jpg',
        'img/no/3.jpg',
        'img/no/4.jpg',
        'img/no/5.jpg',
        'img/no/6.jpg',
        'img/no/7.jpg',
        'img/no/8.jpg',
        'img/no/9.jpg',
        'img/no/10.jpg'
    ];
    
    // Messages arrays
    const yesMessages = [
        "Lo sapevo che avresti detto sì! ❤️",
        "Sarai la mia valentina perfetta! 💕",
        "Sei la scelta migliore della mia vita! 😍",
        "Ti amo tanto! Non potevo immaginare un no! 💖",
        "Yay! Festeggiamo insieme San Valentino! 🎉❤️"
    ];
    
    const noMessages = [
        "Allora rimani da sola! 😂",
        "Davvero? Guarda che bella che sei qui! 🤣",
        "Ok ok, ti lascio sola con la tua bellezza! 😅",
        "Niente San Valentino per te allora! 😜",
        "Ahahah ma dai! Ripensaci! 😂💔"
    ];
    
    // Track used messages to avoid immediate repeats
    let lastYesMessage = -1;
    let lastNoMessage = -1;
    
    // Initialize floating hearts
    createFloatingHearts();
    
    // Floating Hearts Animation
    function createFloatingHearts() {
        setInterval(() => {
            const heart = document.createElement('div');
            heart.className = 'floating-heart';
            heart.innerHTML = ['❤️', '💕', '💖', '💗', '💓'][Math.floor(Math.random() * 5)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDelay = Math.random() * 2 + 's';
            heart.style.fontSize = (Math.random() * 15 + 15) + 'px';
            heartsContainer.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 6000);
        }, 1000);
    }
    
    // Get random item from array, avoiding last used index
    function getRandomItem(array, lastIndex) {
        if (array.length === 1) return { item: array[0], index: 0 };
        
        let newIndex;
        do {
            newIndex = Math.floor(Math.random() * array.length);
        } while (newIndex === lastIndex && array.length > 1);
        
        return { item: array[newIndex], index: newIndex };
    }
    
    // Show random photo with animation
    function showPhoto(photoUrl, isYes) {
        // Remove previous animations
        displayedPhoto.classList.remove('show', 'shake-photo');
        
        // Small delay before showing new photo
        setTimeout(() => {
            displayedPhoto.src = photoUrl;
            displayedPhoto.classList.add('show');
            
            // Add shake animation for "no" photos
            if (!isYes) {
                displayedPhoto.classList.add('shake-photo');
            }
        }, 100);
    }
    
    // Update message with animation
    function updateMessage(text) {
        messageText.style.opacity = '0';
        messageText.style.transform = 'translateY(-10px)';
        
        setTimeout(() => {
            messageText.textContent = text;
            messageText.style.opacity = '1';
            messageText.style.transform = 'translateY(0)';
        }, 200);
    }
    
    // Heart burst effect
    function createHeartBurst(isYes) {
        const burstCount = isYes ? 15 : 8;
        const emoji = isYes ? '❤️' : '💔';
        const color = isYes ? '#E91E63' : '#757575';
        
        for (let i = 0; i < burstCount; i++) {
            const heart = document.createElement('div');
            heart.innerHTML = emoji;
            heart.style.position = 'fixed';
            heart.style.left = '50%';
            heart.style.top = '30%';
            heart.style.fontSize = '25px';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '1000';
            heart.style.transition = 'all 1.2s ease-out';
            document.body.appendChild(heart);
            
            setTimeout(() => {
                const angle = (Math.PI * 2 * i) / burstCount;
                const distance = 150 + Math.random() * 100;
                const x = Math.cos(angle) * distance;
                const y = Math.sin(angle) * distance;
                
                heart.style.transform = `translate(${x}px, ${y}px) scale(1.5) rotate(${Math.random() * 720}deg)`;
                heart.style.opacity = '0';
            }, 50);
            
            setTimeout(() => {
                heart.remove();
            }, 1300);
        }
    }
    
    // Yes button click handler
    yesBtn.addEventListener('click', function() {
        // Get random message
        const { item: message, index } = getRandomItem(yesMessages, lastYesMessage);
        lastYesMessage = index;
        
        // Get random photo
        const { item: photo } = getRandomItem(yesPhotos, -1);
        
        // Update UI
        updateMessage(message);
        showPhoto(photo, true);
        createHeartBurst(true);
        
        // Add button animation
        yesBtn.style.transform = 'scale(1.2)';
        setTimeout(() => {
            yesBtn.style.transform = 'scale(1)';
        }, 200);
    });
    
    // No button click handler
    noBtn.addEventListener('click', function() {
        // Get random message
        const { item: message, index } = getRandomItem(noMessages, lastNoMessage);
        lastNoMessage = index;
        
        // Get random photo (for now just one, but ready for more)
        const { item: photo } = getRandomItem(noPhotos, -1);
        
        // Update UI
        updateMessage(message);
        showPhoto(photo, false);
        createHeartBurst(false);
        
        // Add button animation
        noBtn.style.transform = 'scale(1.2)';
        setTimeout(() => {
            noBtn.style.transform = 'scale(1)';
        }, 200);
    });
    
    // Add smooth transition for message
    messageText.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
});