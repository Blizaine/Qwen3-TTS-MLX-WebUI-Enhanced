module.exports = {
  run: [
    // Update the launcher scripts
    {
      method: "shell.run",
      params: {
        message: "git pull"
      }
    },
    // Update the app repository
    {
      method: "shell.run",
      params: {
        path: "app",
        message: "git pull"
      }
    },
    // Update dependencies
    {
      method: "shell.run",
      params: {
        conda: {
          path: "conda_env",
          python: "python=3.11"
        },
        venv: "env",
        path: "app",
        message: [
          "uv pip install -r requirements.txt --upgrade",
          "uv pip install gradio --upgrade"
        ]
      }
    }
  ]
}
