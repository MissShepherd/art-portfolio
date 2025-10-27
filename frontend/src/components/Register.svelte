<script lang="ts">
  let username = '';
  let email = '';
  let password = '';
  let errors = {
    username: '',
    email: '',
    password: ''
  };

  const validateForm = () => {
    errors = { username: '', email: '', password: '' };
    let isValid = true;

    if (!username) {
      errors.username = 'Username is required';
      isValid = false;
    }
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      errors.email = 'Valid email is required';
      isValid = false;
    }
    if (!password || password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
      isValid = false;
    }

    return isValid;
  };

  const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault();
    if (validateForm()) {
      console.log('Registration successful:', { username, email, password });
    }
  };
</script>

<div class="registration-container">
  <form class="register-form" on:submit={handleSubmit}>
    <div class="form-group">
      <label for="username">Username</label>
      <input type="text" id="username" bind:value={username} />
      {#if errors.username}
        <div class="error">{errors.username}</div>
      {/if}
    </div>

    <div class="form-group">
      <label for="email">Email</label>
      <input type="email" id="email" bind:value={email} />
      {#if errors.email}
        <div class="error">{errors.email}</div>
      {/if}
    </div>

    <div class="form-group">
      <label for="password">Password</label>
      <input type="password" id="password" bind:value={password} />
      {#if errors.password}
        <div class="error">{errors.password}</div>
      {/if}
    </div>

    <button type="submit" class="submit-btn">Register</button>
    <div class="form-footer">
      <a href="/login">Already have an account? Login here.</a>
    </div>
  </form>
</div>
