
<template>
  <div class="consultar_padre">
    <h1>Consulte un Estudiante</h1>
    <ConsultarTabla/>
    <ConsultarFormulario/>
  </div>
</template>

<script>
import ConsultarTabla from '@/components/ConsultarTabla.vue';
import ConsultarFormulario from '@/components/ConsultarFormulario.vue';

export default {
    components: {
        ConsultarTabla,
        ConsultarFormulario
    }
};
</script>

<style scoped>
  /* Your styles here */
</style>