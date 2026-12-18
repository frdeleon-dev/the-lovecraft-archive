export async function initializeEpubReader(epubPath) {

    // Get HTML elements

    const viewer = document.querySelector('#epub-viewer');

    const previousButton = document.querySelector('#previous-page');
    const nextButton = document.querySelector('#next-page');

    const fontDecrease = document.querySelector('#font-decrease');
    const fontIncrease = document.querySelector('#font-increase');

    const themeButton = document.querySelector('#reader-theme');

    const progress = document.querySelector('#reader-progress');


    // Validate EPUB path and library

    if (!viewer || !epubPath) {
        return;
    }

    if (typeof ePub === 'undefined') {
        progress.textContent = 'EPUB reader is unavailable.';
        return;
    }


    // Create EPUB book

    const book = ePub(epubPath);


    // Render EPUB inside HTML container

    const rendition = book.renderTo('epub-viewer', {
        width: '100%',
        height: '100%',
        spread: 'none'
    });


    // Register reading themes

    //rendition.themes.register('light', {
    //    body: {
    //       background: '#F1E8D5',
    //        color: '#252018'
    //    }
    //});

    //rendition.themes.register('dark', {
    //    body: {
    //        background: '#141414',
    //        color: '#DDDDDD'
    //    }
    //});

    // Register reading themes

rendition.themes.register('light', {
    'html': {
        'background-color': '#F1E8D5 !important',
        'color': '#252018 !important'
    },
    'body': {
        'background-color': '#F1E8D5 !important',
        'color': '#252018 !important'
    }
});

rendition.themes.register('dark', {
    'html': {
        'background-color': '#141414 !important',
        'color': '#DDDDDD !important'
    },
    'body': {
        'background-color': '#141414 !important',
        'color': '#DDDDDD !important'
    }
});


    // Set default theme

    let currentTheme = 'light';

    rendition.themes.select(currentTheme);


    // Set default font size

    let fontSize = 100;

    rendition.themes.fontSize(`${fontSize}%`);


    // Load the book

    try {

        progress.textContent = 'Loading book...';

        await rendition.display();

        progress.textContent = 'Ready to read';

    } catch (error) {

        console.error('Error loading EPUB:', error);

        progress.textContent = 'Unable to load this book.';

        return;
    }


    // Previous page

    previousButton.addEventListener('click', () => {

        rendition.prev();

    });


    // Next page

    nextButton.addEventListener('click', () => {

        rendition.next();

    });


    // Increase font size

    fontIncrease.addEventListener('click', () => {

        fontSize = Math.min(fontSize + 10, 180);

        rendition.themes.fontSize(`${fontSize}%`);

    });


    // Decrease font size

    fontDecrease.addEventListener('click', () => {

        fontSize = Math.max(fontSize - 10, 70);

        rendition.themes.fontSize(`${fontSize}%`);

    });


    // Change reading theme

    //themeButton.addEventListener('click', () => {

      //  currentTheme =
      //      currentTheme === 'light' ? 'dark' : 'light';

      //  rendition.themes.select(currentTheme);

       // viewer.style.backgroundColor =
        //    currentTheme === 'dark' ? '#141414' : '#F1E8D5';

    //});

    // Change reading theme

themeButton.addEventListener('click', () => {

    if (currentTheme === 'light') {

        currentTheme = 'dark';

    } else {

        currentTheme = 'light';

    }

    rendition.themes.select(currentTheme);

    viewer.style.backgroundColor =
        currentTheme === 'dark' ? '#141414' : '#F1E8D5';

    console.log('Current theme:', currentTheme);

});


    // Update reading progress

    rendition.on('relocated', (location) => {

        if (location?.start?.percentage != null) {

            const percentage = Math.round(
                location.start.percentage * 100
            );

            progress.textContent = `${percentage}% completed`;

        } else {

            progress.textContent = 'Reading';

        }

    });

}