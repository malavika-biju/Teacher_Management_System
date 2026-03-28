<?php

namespace App\Controllers;

use App\Models\UserModel;
use CodeIgniter\RESTful\ResourceController;
use Firebase\JWT\JWT;
use Exception;

class Auth extends ResourceController
{
    /**
     * @return mixed
     */
    public function register()
    {
        $rules = [
            'email'      => 'required|valid_email|is_unique[auth_user.email]',
            'password'   => 'required|min_length[6]',
            'first_name' => 'required',
            'last_name'  => 'required',
        ];

        if (!$this->validate($rules)) {
            return $this->fail($this->validator->getErrors());
        }

        $model = new UserModel();
        $data = [
            'email'      => $this->request->getVar('email'),
            'password'   => $this->request->getVar('password'),
            'first_name' => $this->request->getVar('first_name'),
            'last_name'  => $this->request->getVar('last_name'),
        ];

        $model->save($data);

        return $this->respondCreated(['message' => 'User registered successfully']);
    }

    /**
     * @return mixed
     */
    public function login()
    {
        $rules = [
            'email'    => 'required|valid_email',
            'password' => 'required',
        ];

        if (!$this->validate($rules)) {
            return $this->fail($this->validator->getErrors());
        }

        $model = new UserModel();
        $user = $model->where('email', $this->request->getVar('email'))->first();

        if (!$user || !password_verify($this->request->getVar('password'), $user['password'])) {
            return $this->failUnauthorized('Invalid email or password');
        }

        $key = getenv('JWT_SECRET') ?: 'your-very-secure-secret-key';
        $payload = [
            'iss'  => 'teacher-management-system',
            'aud'  => 'teacher-management-system',
            'iat'  => time(),
            'nbf'  => time(),
            'exp'  => time() + 3600, // 1 hour
            'data' => [
                'id'    => $user['id'],
                'email' => $user['email'],
            ],
        ];

        $token = JWT::encode($payload, $key, 'HS256');

        return $this->respond([
            'message' => 'Login successful',
            'token'   => $token,
            'user'    => [
                'id'         => $user['id'],
                'email'      => $user['email'],
                'first_name' => $user['first_name'],
                'last_name'  => $user['last_name'],
            ]
        ]);
    }
}
