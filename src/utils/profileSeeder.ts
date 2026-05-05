import { AppDataSource } from "../config/data-source";
import { Profile } from "../entities/Profile";

export const seedProfiles = async () => {
  const profileRepository = AppDataSource.getRepository(Profile);

  const profiles = [
    { name: "ADMIN", description: "Administrador del sistema con acceso total." },
    { name: "SOPORTE", description: "Personal de soporte para gestión de tickets." },
    { name: "CLIENTE", description: "Usuario final o cliente del sistema." },
  ];

  for (const profileData of profiles) {
    const existingProfile = await profileRepository.findOneBy({ name: profileData.name });
    
    if (!existingProfile) {
      const profile = profileRepository.create(profileData);
      await profileRepository.save(profile);
      console.log(`Profile ${profileData.name} created successfully.`);
    }
  }
};
