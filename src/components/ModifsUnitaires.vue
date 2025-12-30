<template>
  <div class="modifs-unitaires">
    <el-tabs v-model="activeTab" type="card">
      <el-tab-pane label="Autres modifications" name="autres">
        <!-- Contenu existant de l'onglet autres modifications -->
      </el-tab-pane>
      <el-tab-pane 
        v-if="hasAdminUpdatePermission" 
        label="Rattrapage unitaire" 
        name="rattrapage"
      >
        <RattrapageUnitaire />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import RattrapageUnitaire from './RattrapageUnitaire.vue'

export default {
  name: 'ModifsUnitaires',
  components: {
    RattrapageUnitaire
  },
  data() {
    return {
      activeTab: 'autres'
    }
  },
  computed: {
    hasAdminUpdatePermission() {
      // Vérifier si l'utilisateur a le droit ADMIN_UPDATE
      // À adapter selon votre système de gestion des permissions
      return this.$store.getters.hasPermission('ADMIN_UPDATE')
    }
  }
}
</script>

<style scoped>
.modifs-unitaires {
  padding: 20px;
}
</style>
