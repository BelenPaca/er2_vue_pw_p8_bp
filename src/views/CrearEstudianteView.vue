<template>
    <div class="crear-estudiante-view">
        <CrearEstudiante/>
    </div>

</template>

<script>
import CrearEstudiante from '@/components/CrearEstudiante.vue';
export default {
    components: {
        CrearEstudiante
    }

};
</script>

<style scoped>
.crear-estudiante-view {
    width: 99 vw;
}

</style>