"use client";

import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { toast } from "react-hot-toast";
import {
    useEffect,
    useState,
    useSyncExternalStore,
} from "react";

import {
    FaArrowLeft,
    FaTicketAlt,
    FaCalendarAlt,
    FaMapMarkerAlt,
} from "react-icons/fa";

import TicketTable from "@/components/TicketTable";
import { useEventDetailStore } from "@/stores/eventDetailStore";
import useSWR from "swr";
import Spinner from "@/components/Spinner";
import { FALLBACK_IMAGE } from "@/constants/not-found";
import { fetcher, getServerUserSnapshot, getUserSnapshot, subscribeToUser } from "@/utils/eventPage";
import { EventApiResponse } from "@/types/event-api-types";

export default function EventPage() {
    const isLoggedIn = useSyncExternalStore(
        subscribeToUser,
        getUserSnapshot,
        getServerUserSnapshot
    );
    const [imgSrc, setImgSrc] = useState(FALLBACK_IMAGE);
    const { eventId } = useParams() as { eventId: string };
    const router = useRouter();
    const {
        event,
        setEvent,
        setLoading,
        setError,
        clearEvent,
    } = useEventDetailStore();

    const {
        error,
        isLoading,
    } = useSWR<EventApiResponse, Error>(
        eventId ? `/api/events/${eventId}` : null,
        fetcher,
        {
            revalidateOnFocus: false,

            onSuccess: (data) => {
                setEvent({
                    id: data.event_id,
                    name: data.event_name,
                    description: data.event_description,
                    date: data.event_date,
                    location: data.event_place,
                    imageUrl: data.event_image,
                    category: data.event_category || "Autres",

                    tickets: data.tickets.map((ticket) => ({
                        id: ticket.ticket_id,
                        type: ticket.ticket_type,
                        price: ticket.ticket_price,
                        status: ticket.ticket_status,
                    })),
                });

                try {
                    new URL(data.event_image);
                    setImgSrc(data.event_image);
                } catch {
                    setImgSrc(FALLBACK_IMAGE);
                }

                setLoading(false);
                setError(null);
            },

            onError: (err) => {
                setError(err.message);
                setLoading(false);
            },
        }
    );

    useEffect(() => {
        return () => {
            clearEvent();
        };
    }, [clearEvent]);

    const handleReservationClick = () => {
        if (!isLoggedIn) {
            toast.error(
                "Veuillez vous connecter pour effectuer une réservation",
                {
                    duration: 4000,
                    position: "top-center",
                }
            );

            router.push("/login");
            return;
        }

        router.push(
            `/dashboard/reservations?eventId=${eventId}`
        );
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center relative bg-bleuNuit">
                <Image
                    src="/img/bgEventId.jpg"
                    alt="Background"
                    fill
                    className="object-cover opacity-40"
                    priority
                />

                <div className="relative z-10 flex flex-col items-center">
                    <Spinner
                        size="lg"
                        color="text-bleuElec"
                    />

                    <p className="mt-6 text-white font-medium animate-pulse">
                        Chargement de l&apos;événement...
                    </p>
                </div>
            </div>
        );
    }

    if (error || !event) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center relative bg-bleuNuit px-4">
                <Image
                    src="/img/bgEventId.jpg"
                    alt="Background"
                    fill
                    className="object-cover opacity-40"
                    priority
                />

                <div className="relative z-10 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 text-center max-w-md w-full shadow-2xl">
                    <div className="w-16 h-16 bg-red-500/20 text-red-400 rounded-full flex items-center justify-center mx-auto mb-6">
                        <span className="text-2xl font-bold">
                            !
                        </span>
                    </div>

                    <h2 className="text-2xl font-bold text-white mb-4">
                        Erreur
                    </h2>

                    <p className="text-gray-300 mb-8">
                        {error?.message || "Événement non trouvé"}
                    </p>

                    <button
                        onClick={() => router.back()}
                        className="w-full bg-bleuElec hover:bg-orMetallique hover:text-bleuNuit text-white font-bold py-3 rounded-xl transition-all duration-300"
                    >
                        Retour
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-32 px-4 sm:px-6 lg:px-8 relative">
            <Image
                src="/img/bgEventId.jpg"
                alt="Background"
                fill
                className="object-cover"
                priority
            />

            <div className="absolute inset-0 bg-bleuNuit/90 backdrop-blur-sm pointer-events-none" />

            <div className="relative z-10 max-w-5xl mx-auto">

                <button
                    onClick={() => router.back()}
                    className="mb-8 inline-flex items-center gap-2 text-gray-300 hover:text-orMetallique transition-colors bg-white/5 px-4 py-2 rounded-full backdrop-blur-md border border-white/10"
                >
                    <FaArrowLeft />
                    Retour aux événements
                </button>

                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl">

                    <div className="relative w-full h-75 sm:h-112.5">
                        <Image
                            src={imgSrc}
                            alt={event.name}
                            fill
                            className="object-cover"
                            priority
                            onError={() => setImgSrc(FALLBACK_IMAGE)}
                        />

                        <div className="absolute inset-0 bg-linear-to-t from-bleuNuit via-bleuNuit/60 to-transparent" />

                        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
                            <span className="inline-block bg-orMetallique text-bleuNuit text-sm font-bold px-4 py-1.5 rounded-full mb-4 shadow-lg">
                                {event.category}
                            </span>

                            <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight drop-shadow-lg">
                                {event.name}
                            </h1>
                        </div>
                    </div>

                    <div className="p-6 sm:p-10">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

                            <div className="lg:col-span-2 space-y-8">

                                <div>
                                    <h2 className="text-xl font-bold text-orMetallique mb-3">
                                        À propos de l&apos;événement
                                    </h2>

                                    <p className="text-gray-300 leading-relaxed text-base sm:text-lg">
                                        {event.description}
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-black/20 p-6 rounded-2xl border border-white/5">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-bleuElec/20 rounded-full flex items-center justify-center shrink-0">
                                            <FaCalendarAlt className="text-bleuElec text-xl" />
                                        </div>

                                        <div>
                                            <h3 className="text-white font-semibold mb-1">
                                                Date et Heure
                                            </h3>

                                            <p className="text-gray-400 text-sm">
                                                {new Date(event.date).toLocaleDateString(
                                                    "fr-FR",
                                                    {
                                                        weekday: "long",
                                                        day: "numeric",
                                                        month: "long",
                                                        year: "numeric",
                                                    }
                                                )}

                                                <br />

                                                à{" "}
                                                {new Date(event.date).toLocaleTimeString(
                                                    "fr-FR",
                                                    {
                                                        hour: "2-digit",
                                                        minute: "2-digit",
                                                    }
                                                )}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-orMetallique/20 rounded-full flex items-center justify-center shrink-0">
                                            <FaMapMarkerAlt className="text-orMetallique text-xl" />
                                        </div>

                                        <div>
                                            <h3 className="text-white font-semibold mb-1">
                                                Lieu
                                            </h3>

                                            <p className="text-gray-400 text-sm">
                                                {event.location}
                                            </p>
                                        </div>
                                    </div>

                                </div>
                            </div>

                            <div className="lg:col-span-1">
                                <div className="bg-black/30 rounded-2xl p-6 border border-white/10 shadow-xl lg:sticky lg:top-32 h-fit">

                                    <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                        <FaTicketAlt className="text-orMetallique" />
                                        Billets
                                    </h2>

                                    <div className="mb-6 overflow-x-auto">
                                        <TicketTable
                                            tickets={event.tickets || []}
                                        />
                                    </div>

                                    <button
                                        onClick={handleReservationClick}
                                        className="w-full py-4 rounded-xl flex items-center justify-center font-bold text-lg bg-bleuElec text-white hover:bg-orMetallique hover:text-bleuNuit transition-all duration-300 shadow-[0_0_15px_rgba(0,119,255,0.4)] hover:shadow-[0_0_25px_rgba(255,186,8,0.6)] transform hover:-translate-y-1"
                                    >
                                        {isLoggedIn
                                            ? "Réserver maintenant"
                                            : "Se connecter pour réserver"}
                                    </button>

                                    <p className="text-center text-xs text-gray-400 mt-4">
                                        Paiement 100% sécurisé
                                    </p>

                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}