<script setup>
import { ref } from 'vue';
import api from '../api';
import { Notyf } from 'notyf';

const props = defineProps({
    movieId: String
});

const emit = defineEmits(['commentAdded']);
const notyf = new Notyf();

const commentText = ref("");
const isSubmitting = ref(false);

async function handlePostComment() {
    if (!commentText.value.trim()) return;
    
    isSubmitting.value = true;
    try {
        await api.patch(`/movies/addComment/${props.movieId}`, {
            comment: commentText.value
        });
        
        notyf.success("Comment posted!");
        commentText.value = ""; 
        emit('commentAdded'); 
    } catch (error) {
        notyf.error("Failed to post comment.");
    } finally {
        isSubmitting.value = false;
    }
}
</script>

<template>
    <div class="mt-4 p-3 border rounded bg-light">
        <h6>Leave a Comment</h6>
        <form @submit.prevent="handlePostComment">
            <textarea 
                v-model="commentText" 
                class="form-control mb-2" 
                placeholder="What did you think of this movie?"
                rows="3"
            ></textarea>
            <button 
                type="submit" 
                class="btn btn-success btn-sm" 
                :disabled="isSubmitting || !commentText.trim()"
            >
                {{ isSubmitting ? 'Posting...' : 'Post Comment' }}
            </button>
        </form>
    </div>
</template>