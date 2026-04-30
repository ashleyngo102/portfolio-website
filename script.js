document.addEventListener('DOMContentLoaded', () => {
    // Make collage items draggable on desktop
    const isMobile = window.matchMedia('(max-width: 1024px)').matches;

    if (!isMobile) {
        const collageItems = document.querySelectorAll('.collage-item');
        let highestZIndex = 100;

        collageItems.forEach(item => {
            // Store initial positions based on computed styles to allow smooth dragging
            const rect = item.getBoundingClientRect();
            
            // Initialize drag variables
            let isDragging = false;
            let currentX;
            let currentY;
            let initialX;
            let initialY;
            let xOffset = 0;
            let yOffset = 0;

            // Bring clicked item to front
            item.addEventListener('mousedown', () => {
                highestZIndex++;
                item.style.zIndex = highestZIndex;
            });

            item.addEventListener('mousedown', dragStart);
            document.addEventListener('mousemove', drag);
            document.addEventListener('mouseup', dragEnd);

            function dragStart(e) {
                // Only drag on left click
                if (e.button !== 0) return;

                initialX = e.clientX - xOffset;
                initialY = e.clientY - yOffset;

                // Prevent text selection when dragging
                if (e.target.classList.contains('terminal-header') || 
                    e.target.closest('.terminal-header') || 
                    e.target.classList.contains('badge-header') ||
                    e.target.classList.contains('sticky-note') ||
                    e.target.id === 'hero-signature') {
                    isDragging = true;
                    item.style.transition = 'none'; // disable transition for instant response
                }
            }

            function drag(e) {
                if (isDragging) {
                    e.preventDefault();
                    currentX = e.clientX - initialX;
                    currentY = e.clientY - initialY;

                    xOffset = currentX;
                    yOffset = currentY;

                    setTranslate(currentX, currentY, item);
                }
            }

            function dragEnd(e) {
                initialX = currentX;
                initialY = currentY;
                isDragging = false;
                item.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease'; // restore
            }

            function setTranslate(xPos, yPos, el) {
                el.style.setProperty('--dx', `${xPos}px`);
                el.style.setProperty('--dy', `${yPos}px`);
            }
        });
    }

    // Simple Terminal Typing Effect
    const terminalBody = document.getElementById('terminal-body-content');
    if (terminalBody) {
        // We can add more interaction here if desired in the future
    }
});
