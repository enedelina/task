module.exports = {
  require: [
    'api_solution/features/step_definitions/**/*.js',
    'api_solution/features/support/**/*.js',
    'common/hooks/**/*.js'
  ],
  paths: [
    'api_solution/features/**/*.feature'
  ],
  format: ['html:reports/report.html'],
  publishQuiet: true,
  failFast: false,
  timeout: 720000
};
