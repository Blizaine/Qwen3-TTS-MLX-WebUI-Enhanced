module.exports = {
  run: [
    // Remove virtual environment
    {
      method: "fs.rm",
      params: {
        path: "app/env"
      }
    },
    // Remove the project-local Python 3.11 runtime
    {
      method: "fs.rm",
      params: {
        path: "conda_env"
      }
    },
    // Remove downloaded models (optional - comment out to keep models)
    // {
    //   method: "fs.rm",
    //   params: {
    //     path: "app/models"
    //   }
    // }
  ]
}
