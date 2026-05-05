import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { Profile } from "./Profile";
import { Option } from "./Option";
import { User } from "./User";

@Entity("profile_options")
export class ProfileOption {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "uuid" })
  profile_id!: string;

  @Column({ type: "uuid" })
  option_id!: string;

  @ManyToOne(() => Option)
  @JoinColumn({ name: "option_id" })
  option!: Option;

  @ManyToOne(() => Profile, (profile) => profile.options, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'profile_id' })
  profile: Profile;
}
