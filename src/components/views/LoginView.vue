<template>
  	<section class="login">
    	<h1>Se connecter</h1>
    	<form @submit.prevent="handleLogin">
			<TextInput
				label="EMail"
				v-model="email"
				type="email"
				placeholder="Adresse Email"
			>
			</TextInput>
			<TextInput
				label="Mot de passe"
				v-model="password"
				type="password"
				placeholder="Mot de passe"
			>
			</TextInput>
			<button type="submit" :disabled="loading">
				{{ loading ? 'Connexion .....' : 'Se connecter' }}
			</button>
			<p class="error" v-if="error">{{ error }}</p>

    	</form>
  	</section>
</template>

<script setup>
  	import { ref } from 'vue';
 	import TextInput from '../forms/TextInput.vue';
  	import useAuth from '@/composables/useAuth';

  	const email = ref('')
  	const password = ref('')

  	const {login, error, loading} = useAuth;
  
  	const handleLogin = () => {
    	login(email.value, password.value)
  	}

</script>

<style scoped>
    .login {
        max-width: 400px;
        margin: 5rem auto;
        padding: 2rem;
        border: 1px solid #ccc;
        border-radius: 8px;
        background-color: #f9f9f9;
    }
    button {
        width: 100%;
        padding: 0.6rem;
        border: none;
        border-radius: 6px;
        background-color: #42b883;
        color: white;
        font-weight: bold;
        cursor: pointer;
        transition: background 0.2s ease;
    }
    button:hover {
        background-color: #369f6b;
    }
    .error {
        color: red;
        margin-top: 0.5rem;
    }
</style>