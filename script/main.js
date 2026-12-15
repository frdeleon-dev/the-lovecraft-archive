import { navigation } from './navigation.js';
import { initializeStories } from './stories.js';

document.addEventListener('DOMContentLoaded', ()=>{
    navigation();
    initializeStories();
})