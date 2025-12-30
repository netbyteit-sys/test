<template>
  <div class="rattrapage-unitaire">
    <div class="search-section">
      <el-select 
        v-model="selectedObjectType" 
        placeholder="Sélectionner le type d'objet"
        style="width: 300px; margin-right: 20px;"
      >
        <el-option
          v-for="type in objectTypes"
          :key="type.value"
          :label="type.label"
          :value="type.value"
        />
      </el-select>
      
      <el-input
        v-model="objectId"
        placeholder="Saisir l'ID"
        style="width: 200px; margin-right: 20px;"
        @keyup.enter.native="searchObject"
      />
      
      <el-button 
        type="primary" 
        @click="searchObject"
        :disabled="!selectedObjectType || !objectId"
      >
        Rechercher
      </el-button>
    </div>

    <div v-if="loading" class="loading-section" v-loading="loading">
      <div style="min-height: 200px;"></div>
    </div>

    <div v-if="error" class="error-section">
      <el-alert
        :title="error"
        type="error"
        :closable="true"
        @close="error = ''"
      />
    </div>

    <!-- Formulaire Personne -->
    <PersonneForm
      v-if="selectedObjectType === 'personne' && currentObject"
      :object="currentObject"
      @submit="handleSubmit"
    />

    <!-- Formulaire Service -->
    <ServiceForm
      v-if="selectedObjectType === 'service' && currentObject"
      :object="currentObject"
      @submit="handleSubmit"
    />

    <!-- Formulaire Compte Facturation -->
    <CompteFacturationForm
      v-if="selectedObjectType === 'compteFacturation' && currentObject"
      :object="currentObject"
      @submit="handleSubmit"
    />

    <!-- Formulaire Mandat -->
    <MandatForm
      v-if="selectedObjectType === 'mandat' && currentObject"
      :object="currentObject"
      @submit="handleSubmit"
    />
  </div>
</template>

<script>
import PersonneForm from './forms/PersonneForm.vue'
import ServiceForm from './forms/ServiceForm.vue'
import CompteFacturationForm from './forms/CompteFacturationForm.vue'
import MandatForm from './forms/MandatForm.vue'
import { searchObject, updateObject } from '../services/rattrapageService'

export default {
  name: 'RattrapageUnitaire',
  components: {
    PersonneForm,
    ServiceForm,
    CompteFacturationForm,
    MandatForm
  },
  data() {
    return {
      selectedObjectType: '',
      objectId: '',
      currentObject: null,
      loading: false,
      error: '',
      objectTypes: [
        { label: 'Personne', value: 'personne' },
        { label: 'Service', value: 'service' },
        { label: 'Compte de facturation', value: 'compteFacturation' },
        { label: 'Mandat', value: 'mandat' }
      ]
    }
  },
  methods: {
    async searchObject() {
      if (!this.selectedObjectType || !this.objectId) {
        this.$message.warning('Veuillez sélectionner un type d\'objet et saisir un ID')
        return
      }

      // Vérifier les permissions
      if (!this.$store.getters.hasPermission('ADMIN_UPDATE')) {
        this.error = 'Vous n\'avez pas les permissions nécessaires pour effectuer cette action'
        return
      }

      this.loading = true
      this.error = ''
      this.currentObject = null

      try {
        const object = await searchObject(this.selectedObjectType, this.objectId)
        this.currentObject = object
      } catch (err) {
        this.error = err.message || 'Erreur lors de la recherche de l\'objet'
        this.$message.error(this.error)
      } finally {
        this.loading = false
      }
    },
    
    async handleSubmit(formData) {
      // Vérifier les permissions avant de soumettre
      if (!this.$store.getters.hasPermission('ADMIN_UPDATE')) {
        this.$message.error('Vous n\'avez pas les permissions nécessaires pour valider les modifications')
        return
      }

      this.$confirm('Voulez-vous vraiment valider les modifications ?', 'Confirmation', {
        confirmButtonText: 'Oui',
        cancelButtonText: 'Non',
        type: 'warning'
      }).then(async () => {
        try {
          this.loading = true
          await updateObject(this.selectedObjectType, this.objectId, formData)
          this.$message.success('Modifications enregistrées avec succès')
          // Recharger l'objet pour afficher les modifications
          await this.searchObject()
        } catch (err) {
          this.$message.error(err.message || 'Erreur lors de l\'enregistrement des modifications')
        } finally {
          this.loading = false
        }
      }).catch(() => {
        // L'utilisateur a annulé
      })
    }
  }
}
</script>

<style scoped>
.rattrapage-unitaire {
  padding: 20px;
}

.search-section {
  display: flex;
  align-items: center;
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 1px solid #e4e7ed;
}

.loading-section {
  min-height: 200px;
  position: relative;
}

.error-section {
  margin-bottom: 20px;
}
</style>
