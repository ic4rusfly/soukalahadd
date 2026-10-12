<?php

declare(strict_types=1);

namespace SoukAlAhad\Support;

/**
 * Tiny service container. Controllers are resolved with their constructor
 * dependencies filled from the container.
 */
final class Container
{
    /** @var array<string, callable> */
    private array $bindings = [];

    /** @var array<string, mixed> */
    private array $instances = [];

    public function singleton(string $abstract, callable $factory): void
    {
        $this->bindings[$abstract] = $factory;
    }

    public function instance(string $abstract, mixed $object): void
    {
        $this->instances[$abstract] = $object;
    }

    public function make(string $abstract): mixed
    {
        if (array_key_exists($abstract, $this->instances)) {
            return $this->instances[$abstract];
        }

        if (isset($this->bindings[$abstract])) {
            $object = ($this->bindings[$abstract])($this);
            $this->instances[$abstract] = $object;

            return $object;
        }

        return $this->build($abstract);
    }

    private function build(string $class): object
    {
        if (!class_exists($class)) {
            throw new \RuntimeException('Cannot resolve unknown class: ' . $class);
        }

        $reflection = new \ReflectionClass($class);
        if (!$reflection->isInstantiable()) {
            throw new \RuntimeException('Class is not instantiable: ' . $class);
        }

        $constructor = $reflection->getConstructor();
        if ($constructor === null) {
            return $reflection->newInstance();
        }

        $arguments = [];
        foreach ($constructor->getParameters() as $parameter) {
            $type = $parameter->getType();
            $name = $type instanceof \ReflectionNamedType ? $type->getName() : null;

            if ($name !== null && !$type->isBuiltin() && (class_exists($name) || interface_exists($name))) {
                $arguments[] = $this->make($name);
            } elseif ($parameter->isDefaultValueAvailable()) {
                $arguments[] = $parameter->getDefaultValue();
            } else {
                throw new \RuntimeException(sprintf('Cannot resolve $%s for %s', $parameter->getName(), $class));
            }
        }

        return $reflection->newInstanceArgs($arguments);
    }
}
