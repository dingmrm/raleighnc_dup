<?php

namespace Drupal\raleigh_request_intercept\EventSubscriber;

use Drupal\Core\Routing\TrustedRedirectResponse;
use Symfony\Component\HttpKernel\KernelEvents;
use Symfony\Component\EventDispatcher\EventSubscriberInterface;
use Symfony\Component\EventDispatcher\Event;


class RaleighInterceptRequest implements EventSubscriberInterface {

	public function checkRequest( Symfony\Component\HttpKernel\Event\RequestEvent $event ) {

		// We only want to override some edit routes
		if( \Drupal::routeMatch()->getRouteName() == 'entity.node.edit_form' ) {

			// Get the node from the route
			$node = \Drupal::routeMatch()->getParameter('node');

			// Ensure we actually loaded a node
			if ($node instanceof \Drupal\node\NodeInterface) {

				// Check if we are on a news or page type node
				if( $node->getType() == 'news' || $node->getType() == 'page' ) {

					// Create the URL for the mercury version of this page
					$url = '/mercury-editor/' . $node->uuid();

					// Set up our redirect
					$response = new TrustedRedirectResponse( $url, 302);

					// Tell Drupal to respond to this event as a redirect
					$event->setResponse( $response );  					
				}
			}			
		}
	}	

	public static function getSubscribedEvents() {
		return [
			KernelEvents::REQUEST => [ 'checkRequest' ],
		];
	}
}