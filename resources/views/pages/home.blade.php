@extends('layouts.app')

@section('title', 'ridiculousparrot_')

@section('content')

<x-background />


<x-sidebar />

<main
    class="
fixed inset-0
z-10

bg-black/35
backdrop-blur-md

border border-white/10

overflow-y-auto
overflow-x-hidden

scroll-smooth
">
    @include('sections.introduction')

    @include('sections.me')

    @include('sections.formation')

    @include('sections.work')

    @include('sections.projects')

    <x-footer />

</main>


@endsection