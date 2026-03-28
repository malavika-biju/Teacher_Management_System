<?php

use CodeIgniter\Router\RouteCollection;

/**
 * @var RouteCollection $routes
 */
$routes->get('/', 'Home::index');

$routes->group('api', function($routes) {
    $routes->post('register', 'Auth::register');
    $routes->post('login', 'Auth::login');
    $routes->post('v1/teachers', 'Teacher::createTeacher'); // Registration should be public

    $routes->group('v1', ['filter' => 'jwt'], function($routes) {
        $routes->get('teachers', 'Teacher::getTeachers');
        $routes->get('users', 'Teacher::getUsers');
    });
});
