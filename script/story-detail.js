import { getStories } from './stories.js';
import { initializeEpubReader } from './epub-reader.js';

export async function initializeStoryDetail() {

    // 1. Get the story ID from the URL

    const params = new URLSearchParams(window.location.search);

    const storyId = params.get('id');



    // 2. Get the story details container

    const storyTitle = document.querySelector('#story-title');

    if (!storyTitle) {
        return;
    }


    // 3. Validate the story ID

    if (!storyId) {
        storyTitle.textContent = 'Story not found';
        return;
    }


    // 4. Load stories from JSON

    const stories = await getStories();


    // 5. Find the selected story

    const selectedStory = stories.find(
        story => story.id === storyId
    );


    // 6. Check if the story exists

    if (!selectedStory) {
        storyTitle.textContent = 'Story not found';
        return;
    }


    // 7. Display story information

    document.querySelector('#story-title').textContent =
        selectedStory.title;

    /*document.querySelector('#story-category').textContent =
        selectedStory.category;*/
        document.querySelector('#story-category').textContent =
    selectedStory.categories.join(' · ');

    document.querySelector('#story-year-written').textContent =
        selectedStory.yearWritten;

    document.querySelector('#story-year-published').textContent =
        selectedStory.yearPublished;

    document.querySelector('#story-type').textContent =
        selectedStory.type;

    document.querySelector('#story-description').textContent =
        selectedStory.description;


    // 8. Display story image

    const storyImage = document.querySelector('#story-image');

    storyImage.src = selectedStory.image;

    storyImage.alt = `Illustration inspired by ${selectedStory.title}`;


    // 9. Configure EPUB download

    const downloadEpub = document.querySelector('#download-epub');

if (selectedStory.epub) {

    downloadEpub.href = selectedStory.epub;

    downloadEpub.download = '';

    // Initialize EPUB reader

    await initializeEpubReader(selectedStory.epub);

} else {

    downloadEpub.hidden = true;

    document.querySelector('#reader-progress').textContent =
        'This story is not available for reading yet.';

}

}