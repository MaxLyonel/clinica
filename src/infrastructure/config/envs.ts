import 'dotenv/config'
import * as joi from 'joi'


interface EnvVars {
  PORT: number
  CLINICA_DB_NAME: string
  CLINICA_DB_HOST: string
  CLINICA_DB_PORT: number
  CLINICA_DB_USERNAME: string
  CLINICA_DB_PASSWORD: string
}

const envsSchema = joi
  .object({
    PORT: joi.number().required(),
    CLINICA_DB_NAME: joi.string().required(),
    CLINICA_DB_HOST: joi.string().required(),
    CLINICA_DB_PORT: joi.number().required(),
    CLINICA_DB_USERNAME: joi.string().required(),
    CLINICA_DB_PASSWORD: joi.string().required(),
  })
  .unknown(true)

const { error, value } = envsSchema.validate({
  ...process.env,
})

if(error) {
  throw new Error(`Config validation error: ${error.message}`)
}

const envVars: EnvVars = value

export const DbEnvs = {
  dbName: envVars.CLINICA_DB_NAME,
  dbHost: envVars.CLINICA_DB_HOST,
  dbPort: envVars.CLINICA_DB_PORT,
  dbUser: envVars.CLINICA_DB_USERNAME,
  dbPass: envVars.CLINICA_DB_PASSWORD
}

export const ownPort = {
  port: envVars.PORT
}
