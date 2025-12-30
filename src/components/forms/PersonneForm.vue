<template>
  <div class="personne-form">
    <el-form 
      ref="form" 
      :model="formData" 
      label-width="200px"
      label-position="left"
    >
      <el-card class="box-card" style="margin-bottom: 20px;">
        <div slot="header">
          <span>Informations Générales</span>
        </div>
        
        <el-form-item label="ID Personne">
          <el-input 
            v-model="formData.idPersonne" 
            :disabled="true"
          />
        </el-form-item>

        <el-form-item label="Personne Morale">
          <el-switch v-model="formData.personneMorale" />
        </el-form-item>

        <el-form-item label="Date de Création">
          <el-date-picker
            v-model="formData.dateCreation"
            type="date"
            placeholder="Sélectionner une date"
            format="dd/MM/yyyy"
            value-format="yyyy-MM-dd"
            style="width: 100%;"
          />
        </el-form-item>

        <el-form-item label="Masque">
          <el-switch v-model="formData.masque" />
        </el-form-item>
      </el-card>

      <el-card class="box-card">
        <div slot="header">
          <span>Personne Morale</span>
        </div>
        
        <el-form-item label="ID Fonctionnel RL">
          <el-input v-model="formData.idFoncRL" />
        </el-form-item>
      </el-card>

      <el-form-item style="margin-top: 30px;">
        <el-button type="primary" @click="handleSubmit">Valider</el-button>
        <el-button @click="handleReset">Réinitialiser</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
export default {
  name: 'PersonneForm',
  props: {
    object: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      formData: {
        idPersonne: '',
        personneMorale: false,
        dateCreation: '',
        masque: false,
        idFoncRL: ''
      }
    }
  },
  watch: {
    object: {
      immediate: true,
      handler(newVal) {
        if (newVal) {
          this.formData = {
            idPersonne: newVal.idPersonne || '',
            personneMorale: newVal.personneMorale || false,
            dateCreation: newVal.dateCreation || '',
            masque: newVal.masque || false,
            idFoncRL: newVal.idFoncRL || ''
          }
        }
      }
    }
  },
  methods: {
    handleSubmit() {
      this.$emit('submit', { ...this.formData })
    },
    handleReset() {
      if (this.object) {
        this.formData = {
          idPersonne: this.object.idPersonne || '',
          personneMorale: this.object.personneMorale || false,
          dateCreation: this.object.dateCreation || '',
          masque: this.object.masque || false,
          idFoncRL: this.object.idFoncRL || ''
        }
      }
    }
  }
}
</script>

<style scoped>
.personne-form {
  margin-top: 20px;
}

.box-card {
  margin-bottom: 20px;
}
</style>
