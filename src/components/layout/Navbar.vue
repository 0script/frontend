<template>
    <nav class="navbar">
        <div class="logo" @click="goTo('/')">DQUEU</div>
        
        <div class="btns">
            <button @click="goTo('/login')">Login</button>
            <button @click="goTo('/')">register</button>
        </div>

    </nav>
</template>

<script setup>
    import { useRouter } from 'vue-router'

    const router = useRouter()

    function goTo(path){
        router.push(path)
    }

</script>

<style scoped>

    .navbar {
        display: flex;
        justify-content: space-between;
        padding: 1rem 2rem;
        background-color: #333;
        color: #fff;
    }

    div.btns{
        display: flex;
        justify-content: center;
        padding: 0.3rem;
    }

    div.btns button {
        margin-left: 1rem;
        padding: 0.5rem 1.2rem;
        border: none;
        border-radius: 6px;
        background-color: #555;
        color: #fff;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.2s ease;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
    }

    div.btns button:hover {
        background-color: #777;
        transform: scale(1);
        box-shadow: 0 4px 8px rgba(0,0,0,0.3);;
    }
</style>