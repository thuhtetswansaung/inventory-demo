import dotenv from 'dotenv'

dotenv.config()

class Config{
    public DATABASE_URL : string
    public PORT: number
    public NODE_ENV: string


    constructor(){
        this.DATABASE_URL = process.env.DATABASE_URL || ''
        this.PORT = Number(process.env.PORT) || 4000
        this.NODE_ENV = process.env.NODE_ENV || ''

    }
}
export const config = new Config();