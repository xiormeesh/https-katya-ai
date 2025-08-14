/**
 * Aerial Static Site - Main JavaScript
 * Minimal JavaScript for loading state management and mobile interaction
 */

(function() {
    'use strict';

    /**
     * Initialize the site when DOM is ready
     */
    function init() {
        // Remove loading class to enable animations
        window.addEventListener('load', function() {
            document.body.classList.remove('loading');
        });

        // Prevent scrolling on touch devices (maintains fixed layout)
        window.addEventListener('touchmove', function(e) {
            e.preventDefault();
        }, { passive: false });

        // Handle orientation changes on mobile devices
        window.addEventListener('orientationchange', function() {
            // Reset scroll position after orientation change
            setTimeout(function() {
                document.body.scrollTop = 0;
                document.documentElement.scrollTop = 0;
            }, 100);
        });

        // Enhanced keyboard navigation for social links
        setupKeyboardNavigation();

        // Performance monitoring (development only)
        if (window.performance && console.log) {
            window.addEventListener('load', function() {
                // Log performance metrics for optimization
                const perfData = window.performance.timing;
                const loadTime = perfData.loadEventEnd - perfData.navigationStart;
                
                if (loadTime > 0) {
                    console.log('Page load time:', loadTime + 'ms');
                }
            });
        }
    }

    /**
     * Setup enhanced keyboard navigation for accessibility
     */
    function setupKeyboardNavigation() {
        const socialLinks = document.querySelectorAll('#header nav ul li a');
        
        socialLinks.forEach(function(link, index) {
            link.addEventListener('keydown', function(e) {
                // Arrow key navigation between social links
                if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                    e.preventDefault();
                    const nextIndex = (index + 1) % socialLinks.length;
                    socialLinks[nextIndex].focus();
                } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                    e.preventDefault();
                    const prevIndex = (index - 1 + socialLinks.length) % socialLinks.length;
                    socialLinks[prevIndex].focus();
                } else if (e.key === 'Home') {
                    e.preventDefault();
                    socialLinks[0].focus();
                } else if (e.key === 'End') {
                    e.preventDefault();
                    socialLinks[socialLinks.length - 1].focus();
                }
            });
        });
    }

    /**
     * Utility function to detect reduced motion preference
     * Used for accessibility and performance optimization
     */
    function prefersReducedMotion() {
        return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    /**
     * Emergency fallback for browsers without CSS animation support
     * Ensures content is always visible
     */
    function ensureContentVisibility() {
        setTimeout(function() {
            const wrapper = document.getElementById('wrapper');
            const header = document.getElementById('header');
            
            if (wrapper && getComputedStyle(wrapper).opacity === '0') {
                wrapper.style.opacity = '1';
            }
            
            if (header && getComputedStyle(header).opacity === '0') {
                header.style.opacity = '1';
                header.style.transform = 'none';
            }
        }, 5000); // 5 second fallback
    }

    /**
     * Handle reduced motion preferences
     */
    function handleReducedMotion() {
        if (prefersReducedMotion()) {
            // Add class to disable animations via CSS
            document.documentElement.classList.add('reduced-motion');
            
            // Immediately show content without animations
            document.body.classList.remove('loading');
        }
    }

    // Initialize reduced motion handling before DOM ready
    handleReducedMotion();

    // Initialize main functionality
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Setup emergency fallback
    ensureContentVisibility();

    // Handle page visibility changes (for performance optimization)
    if (typeof document.hidden !== 'undefined') {
        document.addEventListener('visibilitychange', function() {
            const bg = document.getElementById('bg');
            if (bg) {
                if (document.hidden) {
                    // Pause animations when page is hidden
                    bg.style.animationPlayState = 'paused';
                } else {
                    // Resume animations when page is visible
                    bg.style.animationPlayState = 'running';
                }
            }
        });
    }

})();