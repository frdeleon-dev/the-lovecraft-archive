// Get stories from JSON
export async function getStories() {

    try {

        const response = await fetch('./data/stories.json');

        if (!response.ok) {
            throw new Error('Failed to load stories');
        }

        const stories = await response.json();

        return stories;

    } catch (error) {

        console.error('Error loading stories:', error);

        return [];

    }

}


// Create a story card
function createStoryCard(story) {

    return `
        <article class="story-card" data-id="${story.id}">

            <img
                src="${story.image}"
                alt="Illustration of ${story.title}"
                loading="lazy"
            >

            <div class="story-content">

                <h3>${story.title}</h3>

                <p class="story-year">
                    Published: ${story.yearPublished}
                </p>

                <p class="story-description">
                    ${story.description}
                </p>

                <a href="story-detail.html?id=${story.id}"
                   class="story-link">
                    Explore Story
                </a>

            </div>

        </article>
    `;

}


// Display stories
function displayStories(stories, container) {

    container.innerHTML = stories
        .map(story => createStoryCard(story))
        .join('');

}


// Initialize stories
export async function initializeStories() {

    const featuredContainer =
        document.querySelector('#featured-stories-container');

    const allStoriesContainer =
        document.querySelector('#all-stories-container');

    const categoryFilter =
        document.querySelector('#category-filter');


    // Check if story containers exist

    if (!featuredContainer && !allStoriesContainer) {
        return;
    }

    // Load stories from JSON

    const stories = await getStories();


    // Display featured stories

    if (featuredContainer) {

        const featuredStories = stories.filter(
            story => story.featured === true
        );

        displayStories(featuredStories, featuredContainer);

    }


    // Display all stories

    if (allStoriesContainer) {

        displayStories(stories, allStoriesContainer);


        // Filter stories by category

        if (categoryFilter) {

            categoryFilter.addEventListener('change', () => {

                const selectedCategory = categoryFilter.value;

                let filteredStories;


                if (selectedCategory === 'all') {

                    filteredStories = stories;

                } else {

                    filteredStories = stories.filter(story =>
                        story.categories.includes(selectedCategory)
                    );

                }


                displayStories(filteredStories, allStoriesContainer);

            });

        }

    }

}