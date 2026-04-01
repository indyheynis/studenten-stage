import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, Phone, MessageCircle, Users, TrendingUp, ChevronRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { fetchStats, fetchLeerbedrijven } from '../lib/api';
import { formatDate } from '../lib/utils';

export function Dashboard() {
    const [stats, setStats] = useState({ total: 0, gebeld: 0, motivatie: 0, studenten: 0 });
    const [leerbedrijven, setLeerbedrijven] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            fetchStats(),
            fetchLeerbedrijven({ sort: 'created_at', direction: 'desc' })
        ]).then(([statsData, bedrijven]) => {
            setStats(statsData);
            setLeerbedrijven(bedrijven.slice(0, 5));
            setLoading(false);
        }).catch(err => {
            console.error(err);
            setLoading(false);
        });
    }, []);

    if (loading) {
        return (
            <div className="space-y-6 animate-pulse">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className="h-32 bg-gray-200 rounded-xl" />
                    ))}
                </div>
            </div>
        );
    }

    const completionRate = stats.total > 0 ? Math.round(((stats.gebeld + stats.motivatie) / (stats.total * 2)) * 100) : 0;

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-500 mt-1">Overzicht van alle stagebedrijven</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="animate-fade-in stagger-1 border-l-4 border-l-indigo-500">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-gray-500">Totaal Bedrijven</CardTitle>
                        <Building2 className="w-5 h-5 text-indigo-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-gray-900">{stats.total}</div>
                        <p className="text-xs text-gray-500 mt-1">Geregistreerde leerbedrijven</p>
                    </CardContent>
                </Card>

                <Card className="animate-fade-in stagger-2 border-l-4 border-l-green-500">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-gray-500">Gebeld</CardTitle>
                        <Phone className="w-5 h-5 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-gray-900">{stats.gebeld}</div>
                        <p className="text-xs text-gray-500 mt-1">
                            {stats.total > 0 ? Math.round((stats.gebeld / stats.total) * 100) : 0}% van totaal
                        </p>
                    </CardContent>
                </Card>

                <Card className="animate-fade-in stagger-3 border-l-4 border-l-orange-500">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-gray-500">Motivatiegesprek</CardTitle>
                        <MessageCircle className="w-5 h-5 text-orange-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-gray-900">{stats.motivatie}</div>
                        <p className="text-xs text-gray-500 mt-1">
                            {stats.total > 0 ? Math.round((stats.motivatie / stats.total) * 100) : 0}% van totaal
                        </p>
                    </CardContent>
                </Card>

                <Card className="animate-fade-in stagger-4 border-l-4 border-l-purple-500">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-gray-500">Studenten</CardTitle>
                        <Users className="w-5 h-5 text-purple-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-gray-900">{stats.studenten}</div>
                        <p className="text-xs text-gray-500 mt-1">Actieve studenten</p>
                    </CardContent>
                </Card>
            </div>

            {/* Progress Bar */}
            <Card className="animate-fade-in">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-indigo-500" />
                        Voortgang
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Complete status</span>
                            <span className="font-medium text-gray-900">{completionRate}%</span>
                        </div>
                        <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500 rounded-full"
                                style={{ width: `${completionRate}%` }}
                            />
                        </div>
                        <div className="flex justify-between text-xs text-gray-400 mt-2">
                            <span>Gebeld: {stats.gebeld}/{stats.total}</span>
                            <span>Motivatiegesprek: {stats.motivatie}/{stats.total}</span>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Recent Companies */}
            <Card className="animate-fade-in">
                <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle>Recente Leerbedrijven</CardTitle>
                    <Button variant="ghost" asChild>
                        <Link to="/leerbedrijven" className="flex items-center gap-1 text-sm">
                            Bekijk alles <ChevronRight className="w-4 h-4" />
                        </Link>
                    </Button>
                </CardHeader>
                <CardContent>
                    {leerbedrijven.length === 0 ? (
                        <div className="text-center py-12">
                            <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                            <p className="text-gray-500">Nog geen leerbedrijven toegevoegd</p>
                            <Button className="mt-4" asChild>
                                <Link to="/leerbedrijven">Voeg je eerste bedrijf toe</Link>
                            </Button>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {leerbedrijven.map((bedrijf) => (
                                <div key={bedrijf.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
                                            <Building2 className="w-5 h-5 text-indigo-600" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900">{bedrijf.naam_bedrijf}</p>
                                            <p className="text-sm text-gray-500">{bedrijf.locatie_bedrijf}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Badge variant={bedrijf.gebeld_op ? 'success' : 'warning'}>
                                            {bedrijf.gebeld_op ? 'Gebeld' : 'Niet gebeld'}
                                        </Badge>
                                        <Badge variant={bedrijf.motivatiegesprek ? 'success' : 'warning'}>
                                            {bedrijf.motivatiegesprek ? 'Gesprek' : 'Geen gesprek'}
                                        </Badge>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
