<template>
  <div class="mandat-form">
    <el-form 
      ref="form" 
      :model="formData" 
      label-width="200px"
      label-position="left"
    >
      <el-form-item label="ID RUM">
        <el-input 
          v-model="formData.idRum" 
          :disabled="true"
        />
      </el-form-item>

      <el-form-item label="ID Compte Facturations">
        <el-input v-model="formData.idCompteFacturations" />
      </el-form-item>

      <el-form-item label="ID Personne">
        <el-input v-model="formData.idPersonne" />
      </el-form-item>

      <el-form-item label="ID Fonctionnel Compte Client">
        <el-input v-model="formData.idFoncCompteClient" />
      </el-form-item>

      <el-form-item label="IBAN">
        <el-input v-model="formData.iban" />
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

      <el-form-item label="Statut Mandat">
        <el-input v-model="formData.statutMandat" />
      </el-form-item>

      <el-form-item label="Statut Signature">
        <el-input v-model="formData.statutSignature" />
      </el-form-item>

      <el-form-item label="Date Signature">
        <el-date-picker
          v-model="formData.dateSignature"
          type="date"
          placeholder="Sélectionner une date"
          format="dd/MM/yyyy"
          value-format="yyyy-MM-dd"
          style="width: 100%;"
        />
      </el-form-item>

      <el-form-item style="margin-top: 30px;">
        <el-button type="primary" @click="handleSubmit">Valider</el-button>
        <el-button @click="handleReset">Réinitialiser</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
export default {
  name: 'MandatForm',
  props: {
    object: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      formData: {
        idRum: '',
        idCompteFacturations: '',
        idPersonne: '',
        idFoncCompteClient: '',
        iban: '',
        dateCreation: '',
        statutMandat: '',
        statutSignature: '',
        dateSignature: ''
      }
    }
  },
  watch: {
    object: {
      immediate: true,
      handler(newVal) {
        if (newVal) {
          this.formData = {
            idRum: newVal.idRum || '',
            idCompteFacturations: newVal.idCompteFacturations || '',
            idPersonne: newVal.idPersonne || '',
            idFoncCompteClient: newVal.idFoncCompteClient || '',
            iban: newVal.iban || '',
            dateCreation: newVal.dateCreation || '',
            statutMandat: newVal.statutMandat || '',
            statutSignature: newVal.statutSignature || '',
            dateSignature: newVal.dateSignature || ''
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
          idRum: this.object.idRum || '',
          idCompteFacturations: this.object.idCompteFacturations || '',
          idPersonne: this.object.idPersonne || '',
          idFoncCompteClient: this.object.idFoncCompteClient || '',
          iban: this.object.iban || '',
          dateCreation: this.object.dateCreation || '',
          statutMandat: this.object.statutMandat || '',
          statutSignature: this.object.statutSignature || '',
          dateSignature: this.object.dateSignature || ''
        }
      }
    }
  }
}
</script>

<style scoped>
.mandat-form {
  margin-top: 20px;
}
</style>
