<template>
    <div class="form-group">
        <label :for="id">{{ label }}</label>
        <input 
            :type="type"
            :id="id"
            :placeholder="placeholder"
            :v-model="modelValue"
            @input="$emit('update:modelValue, $event.target.value')"
        />
    </div>
</template>

<script setup>

    defineProps({
        label : String,
        type: {type:String, default: 'text'},
        placeholder: String,
        id: String,
        modelValue: String
    })

    defineEmits(['update:modelValue'])
</script>

<style scoped>

    .form-group {
        display: flex;
        flex-direction: column;
        margin-bottom: 1rem;
    }
    input {
        padding: 0.5rem;
        border-radius: 4px;
        border: 1px solid #ccc;
    }
</style>