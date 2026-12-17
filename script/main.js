import { navigation } from './navigation.js';
import { initializeStories } from './stories.js';
import { initializeStoryDetail } from './story-detail.js';

document.addEventListener('DOMContentLoaded', () => {

    navigation();
    initializeStories();
    initializeStoryDetail();

});