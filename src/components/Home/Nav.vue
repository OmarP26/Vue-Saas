<script setup lang="ts">
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/vue'
</script>

<template>
  <nav>
    <router-link to="/">Home</router-link>
    <router-link to="/about">About</router-link>
    <router-link to="/contact">Contact</router-link>
    <router-link to="/pricing">Pricing</router-link>
    <SignedOut>
      <SignInButton />
    </SignedOut>
    <SignedIn>
      <router-link to="/dashboard">Dashboard</router-link>
      <UserButton />
    </SignedIn>
  </nav>
</template>

<style scoped>
nav {
  display: flex;
  gap: 10px;
  justify-content: center;
}

nav a {
  margin: 0 10px;
}

nav a:hover {
  text-decoration: underline;
}
</style>
