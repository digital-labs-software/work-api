import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
  } from 'typeorm';
  
  @Entity('password_resets')
  export class PasswordReset {
    @PrimaryGeneratedColumn()
    id: number;
  
    @Column()
    email: string;
  
    @Column()
    codigo: string;
  
    @Column({
      type: 'timestamp',
    })
    expiraEn: Date;
  
    @Column({ default: false })
    usado: boolean;
  
    @CreateDateColumn()
    creadoEn: Date;

    
  }