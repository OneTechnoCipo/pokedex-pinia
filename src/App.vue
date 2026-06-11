<template>
  <header>
    <nav>
      <RouterLink to="/">Inicio</RouterLink> |
      <RouterLink to="/pokedex">Pokédex</RouterLink>
    </nav>
  </header>
  <RouterView />
</template>

<style>
header {
  padding: 1rem;
  border-bottom: 2px solid #333;
}
nav a {
  margin-right: 10px;
  font-weight: bold;
  text-decoration: none;
  color: #2c3e50;
}
</style>
