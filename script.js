const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const card = document.querySelector('.card');
const flowerContainer = document.querySelector('.flower-container');
const bgMusic = document.getElementById('bgMusic');

// 1. The "Runaway No" Logic
noBtn.addEventListener('mouseover', () => {
    const maxWidth = window.innerWidth - noBtn.offsetWidth;
    const maxHeight = window.innerHeight - noBtn.offsetHeight;

    // Generate random coordinates ensuring it stays within screen
    const randomX = Math.max(0, Math.floor(Math.random() * maxWidth));
    const randomY = Math.max(0, Math.floor(Math.random() * maxHeight));

    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
});

// 2. The "Yes" Logic
yesBtn.addEventListener('click', () => {
    // Hide question, show celebration
    card.classList.add('show-success');
    
    // Play the music!
    bgMusic.volume = 0.5; // Set volume to 50%
    bgMusic.play().catch(error => {
        console.log("Auto-play prevented. User interaction needed usually.");
    });

    // Intense flower shower
    createFlowers(100);
});

// 3. Falling Flowers Generator
function createFlowers(amount) {
    // Use your specific file names here (ensure they are PNGs!)
    const images = ['iris.png', 'flower.png'];
    
    for (let i = 0; i < amount; i++) {
        const img = document.createElement('img');
        const randomImage = images[Math.floor(Math.random() * images.length)];
        
        img.src = randomImage;
        img.classList.add('flower');
        
        // Random positioning
        img.style.left = Math.random() * 100 + 'vw';
        
        // Random size between 30px and 70px
        const size = Math.random() * 40 + 30; 
        img.style.width = size + 'px';
        
        // Random speed
        img.style.animationDuration = (Math.random() * 3 + 4) + 's';
        
        flowerContainer.appendChild(img);
        
        // Cleanup
        setTimeout(() => {
            img.remove();
        }, 8000);
    }
}

// Gentle background rain of flowers starting immediately
setInterval(() => {
    createFlowers(1);
}, 500);