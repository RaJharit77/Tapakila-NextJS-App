
import { USER_STORAGE_EVENT } from "@/constants/user-storage-event";
import type { EventApiResponse } from "@/types/event-api-types";

/**
 * Écoute les modifications de l'utilisateur dans localStorage.
 *
 * - storage : modifications provenant d'un autre onglet.
 * - user-storage-change : modifications du même onglet.
 */
export function subscribeToUser(callback: () => void) {
    const handleStorage = (event: StorageEvent) => {
        if (event.key === "user" || event.key === null) {
            callback();
        }
    };

    window.addEventListener("storage", handleStorage);
    window.addEventListener(USER_STORAGE_EVENT, callback);

    return () => {
        window.removeEventListener("storage", handleStorage);
        window.removeEventListener(USER_STORAGE_EVENT, callback);
    };
}

/**
 * Récupère l'état de connexion depuis localStorage.
 */
export function getUserSnapshot(): boolean {
    try {
        return Boolean(window.localStorage.getItem("user"));
    } catch {
        return false;
    }
}

/**
 * Valeur initiale utilisée pendant le rendu serveur.
 */
export function getServerUserSnapshot(): boolean {
    return false;
}

/**
 * SWR fetcher pour récupérer les détails d'un événement.
 */
export const fetcher = async (
    url: string
): Promise<EventApiResponse> => {
    const response = await fetch(url);

    if (!response.ok) {
        const errorData = await response.json().catch(() => null);

        throw new Error(
            errorData?.error || "Événement non trouvé"
        );
    }

    return response.json() as Promise<EventApiResponse>;
};
