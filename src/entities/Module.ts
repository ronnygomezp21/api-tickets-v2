import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Option } from "./Option";

@Entity("modules")
export class Module {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar", length: 255 })
  name!: string;

  @Column({ type: "text", nullable: true })
  description!: string;

  @Column({ type: "boolean", default: true })
  active!: boolean;

  @OneToMany(() => Option, (option) => option.module)
  options: Option[];
}
