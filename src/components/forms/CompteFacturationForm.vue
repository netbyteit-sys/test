<template>
  <div class="compte-facturation-form">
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
        
        <el-form-item label="ID Compte Facturation">
          <el-input 
            v-model="formData.idCompteFacturation" 
            :disabled="true"
          />
        </el-form-item>

        <el-form-item label="ID Parcs">
          <el-input v-model="formData.idParcs" />
        </el-form-item>

        <el-form-item label="ID Compte Services">
          <el-input v-model="formData.idCompteServices" />
        </el-form-item>

        <el-form-item label="ID Services">
          <el-input v-model="formData.idServices" />
        </el-form-item>

        <el-form-item label="ID Personne">
          <el-input v-model="formData.idPersonne" />
        </el-form-item>

        <el-form-item label="ID Fonctionnel Compte Client">
          <el-input v-model="formData.idFoncCompteClient" />
        </el-form-item>

        <el-form-item label="ID SAP Compte Facturation">
          <el-input v-model="formData.idSapCompteFacturation" />
        </el-form-item>

        <el-form-item label="Préfixe Compte Facturation">
          <el-input v-model="formData.prefixCompteFacturation" />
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

        <el-form-item label="Propagation SI Facturation">
          <el-switch v-model="formData.propagationSIFacturation" />
        </el-form-item>

        <el-form-item label="Impayé">
          <el-switch v-model="formData.impaye" />
        </el-form-item>

        <el-form-item label="Contentieux">
          <el-switch v-model="formData.contentieux" />
        </el-form-item>

        <el-form-item label="Payeur Divergent">
          <el-switch v-model="formData.payeurDivergent" />
        </el-form-item>
      </el-card>

      <el-card class="box-card">
        <div slot="header">
          <span>Moyen Paiement Compte</span>
        </div>
        
        <el-form-item label="ID RUM">
          <el-input v-model="formData.idRum" />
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
  name: 'CompteFacturationForm',
  props: {
    object: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      formData: {
        idCompteFacturation: '',
        idParcs: '',
        idCompteServices: '',
        idServices: '',
        idPersonne: '',
        idFoncCompteClient: '',
        idSapCompteFacturation: '',
        prefixCompteFacturation: '',
        typeService: '',
        dateCreation: '',
        propagationSIFacturation: false,
        impaye: false,
        contentieux: false,
        payeurDivergent: false,
        idRum: ''
      }
    }
  },
  watch: {
    object: {
      immediate: true,
      handler(newVal) {
        if (newVal) {
          this.formData = {
            idCompteFacturation: newVal.idCompteFacturation || '',
            idParcs: newVal.idParcs || '',
            idCompteServices: newVal.idCompteServices || '',
            idServices: newVal.idServices || '',
            idPersonne: newVal.idPersonne || '',
            idFoncCompteClient: newVal.idFoncCompteClient || '',
            idSapCompteFacturation: newVal.idSapCompteFacturation || '',
            prefixCompteFacturation: newVal.prefixCompteFacturation || '',
            typeService: newVal.typeService || '',
            dateCreation: newVal.dateCreation || '',
            propagationSIFacturation: newVal.propagationSIFacturation || false,
            impaye: newVal.impaye || false,
            contentieux: newVal.contentieux || false,
            payeurDivergent: newVal.payeurDivergent || false,
            idRum: newVal.idRum || ''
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
          idCompteFacturation: this.object.idCompteFacturation || '',
          idParcs: this.object.idParcs || '',
          idCompteServices: this.object.idCompteServices || '',
          idServices: this.object.idServices || '',
          idPersonne: this.object.idPersonne || '',
          idFoncCompteClient: this.object.idFoncCompteClient || '',
          idSapCompteFacturation: this.object.idSapCompteFacturation || '',
          prefixCompteFacturation: this.object.prefixCompteFacturation || '',
          typeService: this.object.typeService || '',
          dateCreation: this.object.dateCreation || '',
          propagationSIFacturation: this.object.propagationSIFacturation || false,
          impaye: this.object.impaye || false,
          contentieux: this.object.contentieux || false,
          payeurDivergent: this.object.payeurDivergent || false,
          idRum: this.object.idRum || ''
        }
      }
    }
  }
}
</script>

<style scoped>
.compte-facturation-form {
  margin-top: 20px;
}

.box-card {
  margin-bottom: 20px;
}
</style>
