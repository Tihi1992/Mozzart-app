<template>
  <main>
    <section aria-labelledby="login-heading" class="login-section">
      <header class="header-element">
        <v-img alt="Mozzart logo" class="logo" :src="logo" width="125" height="125" />
        <h1 id="login-heading" class="title">Welcome to Mozzart have a nice bet</h1>
        <p class="subtitle">Please enter your details.</p>
      </header>
      <v-form ref="formRef" @submit.prevent="loginUser" class="form-element">
        <v-text-field
          v-model="email"
          :rules="[required, emailRules]"
          label="E-mail"
          required
          autocomplete="username"
          inputmode="email"
        />
        <v-btn class="mt-2" type="submit" block>Submit</v-btn>
      </v-form>
    </section>
  </main>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { required, emailRules } from '@/utils/validations'
import logo from '@/assets/mozzart-logo.jpg'

const router = useRouter()

const formRef = ref()

const email = ref('')

const loginUser = () => {
  if (!formRef.value.validate()) return

  localStorage.setItem('username', email.value)
  router.push({ name: 'main' })
}
</script>

<style scoped lang="scss">
.login-section {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  height: 100vh;

  .header-element {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    text-align: center;

    .title {
      font-size: 2.4rem;
      margin-top: 1.6rem;
      margin-bottom: 1rem;
      line-height: 3rem;
    }

    .subtitle {
      font-size: 1.6rem;
    }
  }

  .form-element {
    width: 100%;
    max-width: 420px;
    margin-top: 2.4rem;
  }
}
</style>
