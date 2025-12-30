<template>
  <div class="service-form">
    <el-form 
      ref="form" 
      :model="formData" 
      label-width="200px"
      label-position="left"
    >
      <el-form-item label="ID Compte Service">
        <el-input 
          v-model="formData.idCompteService" 
          :disabled="true"
        />
      </el-form-item>

      <el-form-item label="ID Parc">
        <el-input v-model="formData.idParc" />
      </el-form-item>

      <el-form-item label="Code SI">
        <el-input v-model="formData.codeSI" />
      </el-form-item>

      <el-form-item label="ID Offre Aramis">
        <el-input v-model="formData.idOffreAramis" />
      </el-form-item>

      <el-form-item label="ID Compte Facturation">
        <el-input v-model="formData.idCompteFacturation" />
      </el-form-item>

      <el-form-item label="ID Fonctionnel Compte Client">
        <el-input v-model="formData.idFoncCompteClient" />
      </el-form-item>

      <el-form-item label="SAP ID Compte Client">
        <el-input v-model="formData.sapIdCompteClient" />
      </el-form-item>

      <el-form-item label="ID Fonctionnel Doc Contractuel">
        <el-input v-model="formData.idFoncDocContractuel" />
      </el-form-item>

      <el-form-item label="Type Service">
        <el-select v-model="formData.typeService" placeholder="Sélectionner un type" style="width: 100%;">
          <el-option label="MOBILE" value="MOBILE" />
          <el-option label="FIXE" value="FIXE" />
          <el-option label="BHT" value="BHT" />
          <el-option label="LOCATION" value="LOCATION" />
          <el-option label="AUTRE" value="AUTRE" />
        </el-select>
      </el-form-item>

      <el-form-item label="Payeur Divergent">
        <el-switch v-model="formData.payeurDivergent" />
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

      <el-form-item label="Date de Résiliation">
        <el-date-picker
          v-model="formData.dateResiliation"
          type="date"
          placeholder="Sélectionner une date"
          format="dd/MM/yyyy"
          value-format="yyyy-MM-dd"
          style="width: 100%;"
        />
      </el-form-item>

      <el-form-item label="Date d'Activation">
        <el-date-picker
          v-model="formData.dateActivation"
          type="date"
          placeholder="Sélectionner une date"
          format="dd/MM/yyyy"
          value-format="yyyy-MM-dd"
          style="width: 100%;"
        />
      </el-form-item>

      <el-form-item label="Archive">
        <el-switch v-model="formData.archive" />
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
  name: 'ServiceForm',
  props: {
    object: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      formData: {
        idCompteService: '',
        idParc: '',
        codeSI: '',
        idOffreAramis: '',
        idCompteFacturation: '',
        idFoncCompteClient: '',
        sapIdCompteClient: '',
        idFoncDocContractuel: '',
        typeService: '',
        payeurDivergent: false,
        dateCreation: '',
        dateResiliation: '',
        dateActivation: '',
        archive: false
      }
    }
  },
  watch: {
    object: {
      immediate: true,
      handler(newVal) {
        if (newVal) {
          this.formData = {
            idCompteService: newVal.idCompteService || '',
            idParc: newVal.idParc || '',
            codeSI: newVal.codeSI || '',
            idOffreAramis: newVal.idOffreAramis || '',
            idCompteFacturation: newVal.idCompteFacturation || '',
            idFoncCompteClient: newVal.idFoncCompteClient || '',
            sapIdCompteClient: newVal.sapIdCompteClient || '',
            idFoncDocContractuel: newVal.idFoncDocContractuel || '',
            typeService: newVal.typeService || '',
            payeurDivergent: newVal.payeurDivergent || false,
            dateCreation: newVal.dateCreation || '',
            dateResiliation: newVal.dateResiliation || '',
            dateActivation: newVal.dateActivation || '',
            archive: newVal.archive || false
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
          idCompteService: this.object.idCompteService || '',
          idParc: this.object.idParc || '',
          codeSI: this.object.codeSI || '',
          idOffreAramis: this.object.idOffreAramis || '',
          idCompteFacturation: this.object.idCompteFacturation || '',
          idFoncCompteClient: this.object.idFoncCompteClient || '',
          sapIdCompteClient: this.object.sapIdCompteClient || '',
          idFoncDocContractuel: this.object.idFoncDocContractuel || '',
          typeService: this.object.typeService || '',
          payeurDivergent: this.object.payeurDivergent || false,
          dateCreation: this.object.dateCreation || '',
          dateResiliation: this.object.dateResiliation || '',
          dateActivation: this.object.dateActivation || '',
          archive: this.object.archive || false
        }
      }
    }
  }
}
</script>

<style scoped>
.service-form {
  margin-top: 20px;
}
</style>
